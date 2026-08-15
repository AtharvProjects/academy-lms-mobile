import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  ShieldAlert,
  DollarSign,
  Users,
  Activity,
  FileCheck,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Server,
  Database,
  ArrowRight,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export const AdminHomeScreen: React.FC = () => {
  const router = useRouter();
  const { user, courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
    >
      {/* Super Admin Status Banner */}
      <View
        style={[
          styles.bannerCard,
          { backgroundColor: 'rgba(244, 63, 94, 0.12)', borderColor: '#F43F5E' },
          AppleShadow.soft,
        ]}
      >
        <View style={styles.bannerRow}>
          <ShieldAlert size={26} color="#F43F5E" />
          <View style={{ flex: 1 }}>
            <Text style={[styles.bannerKicker, AppleTypography.caption1, { color: '#F43F5E' }]}>
              EXAMINATION BOARD CONTROLLER
            </Text>
            <Text style={[styles.bannerTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
              Academy LMS Governance Console
            </Text>
            <Text style={[styles.bannerSubtitle, AppleTypography.footnote, { color: colors.textSecondary }]}>
              Monitoring live test proctoring, faculty curriculum submissions, and fee disbursements.
            </Text>
          </View>
        </View>
      </View>

      {/* Financial & Platform KPI Grid */}
      <View style={styles.sectionHeader}>
        <TrendingUp size={18} color={colors.emerald} />
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          Platform Vital Metrics (August 2026)
        </Text>
      </View>

      <View style={styles.kpiGrid}>
        <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <Text style={[styles.kpiLabel, AppleTypography.caption1, { color: colors.textSecondary }]}>
            MONTHLY GROSS REVENUE
          </Text>
          <Text style={[styles.kpiVal, AppleTypography.title1, { color: colors.emerald }]}>
            ₹18,45,200
          </Text>
          <Text style={[styles.kpiSub, AppleTypography.caption2, { color: colors.emerald }]}>
            ↑ 22.4% vs July
          </Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <Text style={[styles.kpiLabel, AppleTypography.caption1, { color: colors.textSecondary }]}>
            ENROLLED ASPIRANTS
          </Text>
          <Text style={[styles.kpiVal, AppleTypography.title1, { color: colors.accent }]}>
            12,450
          </Text>
          <Text style={[styles.kpiSub, AppleTypography.caption2, { color: colors.accent }]}>
            +480 registered this week
          </Text>
        </View>
      </View>

      {/* Admin Quick Action Docks */}
      <View style={styles.quickDock}>
        {[
          {
            title: 'Verify Courses',
            icon: FileCheck,
            color: '#3B82F6',
            onPress: () => router.push('/(tabs)/courses'),
          },
          {
            title: 'Aspirants',
            icon: Users,
            color: '#8B5CF6',
            onPress: () => router.push('/(tabs)/shorts'),
          },
          {
            title: 'Financials',
            icon: DollarSign,
            color: '#10B981',
            onPress: () => router.push('/(tabs)/live'),
          },
          {
            title: 'Security',
            icon: ShieldAlert,
            color: '#F43F5E',
            onPress: () => router.push('/(tabs)/profile'),
          },
        ].map((act, idx) => {
          const IconComp = act.icon;
          return (
            <SpringPressable
              key={idx}
              onPress={act.onPress}
              style={[
                styles.quickItem,
                { backgroundColor: colors.surface, borderColor: colors.border },
                AppleShadow.soft,
              ]}
            >
              <View style={[styles.quickCircle, { backgroundColor: `${act.color}15` }]}>
                <IconComp size={20} color={act.color} />
              </View>
              <Text style={[styles.quickText, AppleTypography.caption1, { color: colors.textPrimary }]}>
                {act.title}
              </Text>
            </SpringPressable>
          );
        })}
      </View>

      {/* Urgent Course & Mock Test Approvals */}
      <View style={styles.sectionHeader}>
        <FileCheck size={18} color={colors.accent} />
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          Pending Syllabus Approvals (2)
        </Text>
        <SpringPressable onPress={() => router.push('/(tabs)/courses')}>
          <Text style={[styles.viewAllText, AppleTypography.footnote, { color: colors.accent }]}>
            View Queue →
          </Text>
        </SpringPressable>
      </View>

      {[
        {
          title: 'MPSC Rajyaseva GS-1: History & Maharashtra Heritage',
          author: 'Dr. Sachin Deshmukh',
          lessons: 48,
          date: 'Submitted Today, 08:30 AM',
          type: 'MPSC Rajyaseva Batch',
        },
        {
          title: 'UPSC CSAT Masterclass: Quantitative Aptitude & Reasoning',
          author: 'Prof. Sneha Kulkarni',
          lessons: 36,
          date: 'Submitted Yesterday',
          type: 'CSAT Prelims Series',
        },
      ].map((item, idx) => (
        <View
          key={idx}
          style={[
            styles.approvalCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <View style={styles.approvalHeader}>
            <Badge label={item.type} variant="purple" />
            <Text style={[styles.approvalDate, AppleTypography.caption2, { color: colors.textTertiary }]}>
              {item.date}
            </Text>
          </View>

          <Text style={[styles.approvalTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
            {item.title}
          </Text>
          <Text style={[styles.approvalMeta, AppleTypography.footnote, { color: colors.textSecondary }]}>
            Authored by {item.author} • {item.lessons} Video Lessons
          </Text>

          <View style={styles.approvalActionRow}>
            <SpringPressable
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                Alert.alert('Approved!', `"${item.title}" is now published live to students.`);
              }}
              style={[styles.approveBtn, { backgroundColor: colors.emerald }]}
            >
              <CheckCircle size={14} color="#FFFFFF" />
              <Text style={[styles.approveBtnText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
                Approve & Publish
              </Text>
            </SpringPressable>
          </View>
        </View>
      ))}

      {/* System & Edge Infrastructure Health */}
      <View style={styles.sectionHeader}>
        <Server size={18} color="#10B981" />
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          Cloud Infrastructure & Live Proctoring
        </Text>
      </View>

      <View style={[styles.systemCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
        {[
          { label: 'Supabase Edge DB (Mumbai Region)', status: '12ms Ping • 100% OK', ok: true },
          { label: 'Cloudflare HLS Video CDN Transcoder', status: '99.99% Uptime', ok: true },
          { label: 'Razorpay / Stripe Payment Webhooks', status: 'Operational', ok: true },
          { label: 'WebSocket Live Q&A Push Relay', status: 'Active (642 Conn)', ok: true },
        ].map((srv, idx) => (
          <View
            key={idx}
            style={[
              styles.systemRow,
              {
                borderBottomColor: colors.separator,
                borderBottomWidth: idx < 3 ? 1 : 0,
              },
            ]}
          >
            <Text style={[styles.systemLabel, AppleTypography.subhead, { color: colors.textPrimary }]}>
              {srv.label}
            </Text>
            <Badge label={srv.status} variant="success" />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 16,
  },
  bannerCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bannerKicker: {
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  bannerTitle: {
    fontWeight: '800',
    marginBottom: 4,
  },
  bannerSubtitle: {
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 12,
    gap: 6,
  },
  sectionTitle: {
    fontWeight: '700',
    flex: 1,
  },
  viewAllText: {
    fontWeight: '600',
  },
  kpiGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  kpiCard: {
    flex: 1,
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  kpiLabel: {
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  kpiVal: {
    fontWeight: '800',
    marginBottom: 4,
  },
  kpiSub: {
    fontWeight: '600',
  },
  quickDock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 20,
  },
  quickItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  quickCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickText: {
    fontWeight: '600',
  },
  approvalCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  approvalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  approvalDate: {},
  approvalTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  approvalMeta: {
    marginBottom: 12,
  },
  approvalActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  approveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: AppleRadius.md,
  },
  approveBtnText: {
    fontWeight: '700',
  },
  systemCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  systemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
  },
  systemLabel: {
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
});
