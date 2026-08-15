import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  DollarSign,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Building,
  ShieldCheck,
} from 'lucide-react-native';
import { mockAdminTransactions } from '../../data/mockData';

export const AdminFinancesScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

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
          Revenue & Payouts
        </Text>
        <Text style={[styles.headerSub, AppleTypography.subhead, { color: colors.textSecondary }]}>
          Financial audits, fee collections & faculty disbursements
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Gross Overview Card */}
        <View
          style={[
            styles.heroRevenueCard,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.medium,
          ]}
        >
          <Text style={[styles.heroKicker, AppleTypography.caption1, { color: colors.textSecondary }]}>
            TOTAL REVENUE (FY 2026-27)
          </Text>
          <Text style={[styles.heroVal, AppleTypography.largeTitle, { color: colors.emerald }]}>
            ₹48,25,800
          </Text>
          <Text style={[styles.heroSub, AppleTypography.footnote, { color: colors.emerald }]}>
            ↑ 28.5% year-on-year growth across UPSC & MPSC courses
          </Text>

          <View style={[styles.revenueSplitRow, { borderColor: colors.separator }]}>
            <View style={styles.splitCol}>
              <Text style={[styles.splitVal, AppleTypography.headline, { color: colors.textPrimary }]}>
                ₹38,50,000
              </Text>
              <Text style={[styles.splitLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Course Sales
              </Text>
            </View>
            <View style={styles.splitCol}>
              <Text style={[styles.splitVal, AppleTypography.headline, { color: colors.accent }]}>
                ₹9,75,800
              </Text>
              <Text style={[styles.splitLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Test Series Passes
              </Text>
            </View>
          </View>
        </View>

        {/* 3 Metric Summary Boxes */}
        <View style={styles.metricsRow}>
          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <ArrowDownLeft size={20} color={colors.emerald} />
            <Text style={[styles.metricNumber, AppleTypography.headline, { color: colors.textPrimary }]}>
              ₹18.4L
            </Text>
            <Text style={[styles.metricLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              This Month
            </Text>
          </View>

          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <ArrowUpRight size={20} color="#F43F5E" />
            <Text style={[styles.metricNumber, AppleTypography.headline, { color: colors.textPrimary }]}>
              ₹6.8L
            </Text>
            <Text style={[styles.metricLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Faculty Payouts
            </Text>
          </View>

          <View style={[styles.metricBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <ShieldCheck size={20} color={colors.accent} />
            <Text style={[styles.metricNumber, AppleTypography.headline, { color: colors.textPrimary }]}>
              99.8%
            </Text>
            <Text style={[styles.metricLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Payment Success
            </Text>
          </View>
        </View>

        {/* Real-time Transaction Feed */}
        <View style={styles.sectionHeader}>
          <CreditCard size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Live Payment Gateway Audits
          </Text>
        </View>

        {mockAdminTransactions.map((tx) => (
          <View
            key={tx.id}
            style={[
              styles.txCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <View
              style={[
                styles.txIconCircle,
                { backgroundColor: tx.type === 'credit' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)' },
              ]}
            >
              {tx.type === 'credit' ? (
                <ArrowDownLeft size={20} color={colors.emerald} />
              ) : (
                <ArrowUpRight size={20} color="#F43F5E" />
              )}
            </View>

            <View style={styles.txDetails}>
              <Text style={[styles.txTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                {tx.title}
              </Text>
              <Text style={[styles.txMeta, AppleTypography.caption2, { color: colors.textSecondary }]}>
                {tx.date} • {tx.gateway}
              </Text>
            </View>

            <View style={styles.txAmountCol}>
              <Text
                style={[
                  styles.txAmount,
                  AppleTypography.headline,
                  { color: tx.type === 'credit' ? colors.emerald : '#F43F5E' },
                ]}
              >
                {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
              </Text>
              <Badge label={tx.status} variant={tx.status === 'Completed' ? 'success' : 'warning'} />
            </View>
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
  headerTitle: {
    fontWeight: '800',
  },
  headerSub: {
    marginTop: 2,
  },
  scrollContent: {
    padding: 16,
  },
  heroRevenueCard: {
    borderRadius: AppleRadius.xxl,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
  },
  heroKicker: {
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  heroVal: {
    fontWeight: '800',
    marginBottom: 4,
  },
  heroSub: {
    fontWeight: '600',
    marginBottom: 16,
  },
  revenueSplitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
  },
  splitCol: {},
  splitVal: {
    fontWeight: '700',
  },
  splitLbl: {
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  metricBox: {
    flex: 1,
    padding: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
  },
  metricNumber: {
    fontWeight: '800',
    marginTop: 6,
    marginBottom: 2,
  },
  metricLabel: {},
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  txCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  txIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txDetails: {
    flex: 1,
  },
  txTitle: {
    fontWeight: '700',
    marginBottom: 2,
  },
  txMeta: {},
  txAmountCol: {
    alignItems: 'flex-end',
    gap: 4,
  },
  txAmount: {
    fontWeight: '800',
  },
});
