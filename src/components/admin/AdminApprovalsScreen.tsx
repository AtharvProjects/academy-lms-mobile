import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  FileCheck2,
  CheckCircle,
  XCircle,
  Eye,
  AlertCircle,
  Clock,
  BookOpen,
  Filter,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export const AdminApprovalsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({});
  const [rejectedIds, setRejectedIds] = useState<Record<string, boolean>>({});

  const pendingList = [
    {
      id: 'app_1',
      title: 'MPSC Rajyaseva GS-1: History & Maharashtra Heritage',
      faculty: 'Dr. Sachin Deshmukh',
      category: 'MPSC Rajyaseva',
      lessonsCount: 48,
      durationHours: 36.5,
      submittedDate: 'Today, 08:30 AM',
      syllabusCheck: 'Verified against MPSC 2025 Gazette',
      fee: '₹2,899',
    },
    {
      id: 'app_2',
      title: 'UPSC CSAT Masterclass: Quantitative Aptitude & Reasoning',
      faculty: 'Prof. Sneha Kulkarni',
      category: 'CSAT Prelims',
      lessonsCount: 36,
      durationHours: 24.0,
      submittedDate: 'Yesterday, 04:15 PM',
      syllabusCheck: 'PYQ 2014-2024 Included',
      fee: '₹1,999',
    },
    {
      id: 'app_3',
      title: 'All India UPSC Prelims Mock Test Series (10 Full Tests)',
      faculty: 'Vikramaditya Roy',
      category: 'Test Series Pass',
      lessonsCount: 10,
      durationHours: 20.0,
      submittedDate: 'Aug 10, 2026',
      syllabusCheck: 'Strict 1/3rd Negative Marking Key Checked',
      fee: '₹1,499',
    },
  ];

  const handleApprove = (item: typeof pendingList[0]) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setApprovedIds((prev) => ({ ...prev, [item.id]: true }));
    Alert.alert('Course Approved & Published', `"${item.title}" is now available in the public catalog.`);
  };

  const handleReject = (item: typeof pendingList[0]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setRejectedIds((prev) => ({ ...prev, [item.id]: true }));
    Alert.alert('Course Feedback Sent', `Feedback sent to ${item.faculty} for revision.`);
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
        <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
          Curriculum Approvals
        </Text>
        <Text style={[styles.headerSub, AppleTypography.subhead, { color: colors.textSecondary }]}>
          Examination Board quality assurance & syllabus checks
        </Text>

        {/* Tab Filters */}
        <View style={styles.tabRow}>
          {[
            { id: 'pending', label: 'Pending Review (3)' },
            { id: 'approved', label: 'Approved (12)' },
            { id: 'rejected', label: 'Returned (1)' },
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
                    styles.tabText,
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
        {pendingList.map((item) => {
          const isDone = approvedIds[item.id];
          const isRejected = rejectedIds[item.id];

          return (
            <View
              key={item.id}
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
                AppleShadow.soft,
              ]}
            >
              <View style={styles.cardHeader}>
                <Badge label={item.category} variant="purple" />
                <Badge label={item.fee} variant="primary" />
              </View>

              <Text style={[styles.title, AppleTypography.headline, { color: colors.textPrimary }]}>
                {item.title}
              </Text>

              <Text style={[styles.faculty, AppleTypography.subhead, { color: colors.accent }]}>
                By {item.faculty}
              </Text>

              <View style={[styles.syllabusCheckCard, { backgroundColor: colors.surfaceSecondary }]}>
                <CheckCircle size={14} color={colors.emerald} />
                <Text style={[styles.syllabusCheckText, AppleTypography.caption1, { color: colors.textPrimary }]}>
                  {item.syllabusCheck}
                </Text>
              </View>

              <View style={styles.metaRow}>
                <Text style={[styles.metaItem, AppleTypography.caption1, { color: colors.textSecondary }]}>
                  {item.lessonsCount} Lessons • {item.durationHours} Hours
                </Text>
                <Text style={[styles.metaItem, AppleTypography.caption2, { color: colors.textTertiary }]}>
                  {item.submittedDate}
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionRow}>
                {isDone ? (
                  <View style={[styles.statusBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                    <CheckCircle size={16} color={colors.emerald} />
                    <Text style={[styles.statusBadgeText, AppleTypography.subhead, { color: colors.emerald }]}>
                      Published Live
                    </Text>
                  </View>
                ) : isRejected ? (
                  <View style={[styles.statusBadge, { backgroundColor: 'rgba(244, 63, 94, 0.15)' }]}>
                    <XCircle size={16} color="#F43F5E" />
                    <Text style={[styles.statusBadgeText, AppleTypography.subhead, { color: '#F43F5E' }]}>
                      Returned for Revision
                    </Text>
                  </View>
                ) : (
                  <>
                    <SpringPressable
                      onPress={() => handleReject(item)}
                      style={[styles.rejectBtn, { borderColor: '#F43F5E' }]}
                    >
                      <XCircle size={15} color="#F43F5E" />
                      <Text style={[styles.rejectText, AppleTypography.subhead, { color: '#F43F5E' }]}>
                        Request Changes
                      </Text>
                    </SpringPressable>

                    <SpringPressable
                      onPress={() => handleApprove(item)}
                      style={[styles.approveBtn, { backgroundColor: colors.emerald }]}
                    >
                      <CheckCircle size={15} color="#FFFFFF" />
                      <Text style={[styles.approveText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
                        Approve & Publish
                      </Text>
                    </SpringPressable>
                  </>
                )}
              </View>
            </View>
          );
        })}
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
  headerTitle: {
    fontWeight: '800',
  },
  headerSub: {
    marginTop: 2,
    marginBottom: 12,
  },
  tabRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tabChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
  },
  tabText: {},
  scrollContent: {
    padding: 16,
  },
  card: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  faculty: {
    fontWeight: '600',
    marginBottom: 10,
  },
  syllabusCheckCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: AppleRadius.md,
    marginBottom: 10,
  },
  syllabusCheckText: {
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  metaItem: {},
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  rejectBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
  },
  rejectText: {
    fontWeight: '700',
  },
  approveBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
  },
  approveText: {
    fontWeight: '700',
  },
  statusBadge: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
  },
  statusBadgeText: {
    fontWeight: '700',
  },
});
