import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { Header } from '../../src/components/common/Header';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { Badge } from '../../src/components/common/Badge';
import {
  ShieldAlert,
  DollarSign,
  Users,
  Activity,
  CheckCircle,
  AlertCircle,
  FileCheck,
  Settings,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function AdminDashboardScreen() {
  const { user, courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        showBack
        title="Admin Control Center"
        subtitle="Global Platform Governance"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 }]}
      >
        {/* Admin Warning Banner */}
        <View
          style={[
            styles.bannerCard,
            { backgroundColor: 'rgba(244, 63, 94, 0.15)', borderColor: '#F43F5E' },
            AppleShadow.soft,
          ]}
        >
          <View style={styles.bannerRow}>
            <ShieldAlert size={24} color="#F43F5E" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.bannerTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                Super Administrator Access
              </Text>
              <Text style={[styles.bannerSubtitle, AppleTypography.footnote, { color: colors.textSecondary }]}>
                All database mutations and payouts are audited with high security logs.
              </Text>
            </View>
          </View>
        </View>

        {/* Financial KPIs */}
        <View style={styles.sectionHeader}>
          <DollarSign size={18} color={colors.emerald} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Financial Performance (30 Days)
          </Text>
        </View>

        <View style={styles.financesGrid}>
          <View style={[styles.financeCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Text style={[styles.financeLabel, AppleTypography.caption1, { color: colors.textSecondary }]}>
              GROSS REVENUE
            </Text>
            <Text style={[styles.financeValue, AppleTypography.title1, { color: colors.emerald }]}>
              $48,250
            </Text>
            <Text style={[styles.financeSub, AppleTypography.caption2, { color: colors.emerald }]}>
              ↑ 18.4% vs last month
            </Text>
          </View>

          <View style={[styles.financeCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Text style={[styles.financeLabel, AppleTypography.caption1, { color: colors.textSecondary }]}>
              ACTIVE LEARNERS
            </Text>
            <Text style={[styles.financeValue, AppleTypography.title1, { color: colors.accent }]}>
              12,450
            </Text>
            <Text style={[styles.financeSub, AppleTypography.caption2, { color: colors.accent }]}>
              +312 enrolled this week
            </Text>
          </View>
        </View>

        {/* Pending Approvals */}
        <View style={styles.sectionHeader}>
          <FileCheck size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Pending Course Approvals
          </Text>
        </View>

        {[
          { title: 'MPSC Rajyaseva GS-1: History & Maharashtra Heritage', author: 'Dr. Sachin Deshmukh', lessons: 48, date: 'Submitted Today' },
          { title: 'UPSC CSAT Masterclass: Quantitative Aptitude & Reasoning', author: 'Prof. Sneha Kulkarni', lessons: 36, date: 'Submitted Yesterday' },
        ].map((item, idx) => (
          <View
            key={idx}
            style={[
              styles.approvalCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <View style={styles.approvalInfo}>
              <Text style={[styles.approvalTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                {item.title}
              </Text>
              <Text style={[styles.approvalMeta, AppleTypography.footnote, { color: colors.textSecondary }]}>
                by {item.author} • {item.lessons} Lessons • {item.date}
              </Text>
            </View>

            <View style={styles.approvalActions}>
              <SpringPressable
                onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}
                style={[styles.approveBtn, { backgroundColor: colors.emerald }]}
              >
                <CheckCircle size={14} color="#FFFFFF" />
                <Text style={[styles.approveBtnText, AppleTypography.caption1, { color: '#FFFFFF' }]}>
                  Approve
                </Text>
              </SpringPressable>
            </View>
          </View>
        ))}

        {/* System Health */}
        <View style={styles.sectionHeader}>
          <Activity size={18} color="#10B981" />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Global System Diagnostics
          </Text>
        </View>

        <View style={[styles.systemCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          {[
            { label: 'Supabase Edge Database & Auth', status: 'Operational (14ms)', ok: true },
            { label: 'Video CDN & HLS Transcoding Engine', status: 'Operational (99.98%)', ok: true },
            { label: 'Payment Gateway (Stripe & Razorpay)', status: 'Operational', ok: true },
            { label: 'Real-time WebSocket Push Relay', status: 'Operational', ok: true },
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  bannerCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bannerTitle: {
    fontWeight: '700',
    marginBottom: 2,
  },
  bannerSubtitle: {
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
  financesGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  financeCard: {
    flex: 1,
    padding: 16,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  financeLabel: {
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  financeValue: {
    fontWeight: '800',
    marginBottom: 4,
  },
  financeSub: {
    fontWeight: '600',
  },
  approvalCard: {
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginBottom: 12,
  },
  approvalInfo: {
    marginBottom: 10,
  },
  approvalTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  approvalMeta: {},
  approvalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  approveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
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
    padding: 14,
  },
  systemLabel: {
    fontWeight: '600',
    flex: 1,
    marginRight: 10,
  },
});
