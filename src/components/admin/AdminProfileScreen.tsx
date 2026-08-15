import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Switch, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import { RoleSwitcherModal } from '../common/RoleSwitcherModal';
import {
  ShieldAlert,
  Shield,
  Key,
  Server,
  Database,
  Moon,
  Sun,
  ChevronRight,
  HardDrive,
  RefreshCw,
  Sliders,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export const AdminProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { user, themeMode, toggleTheme } = useLMS();
  const colors = AppleColors[themeMode];

  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [proctoringStrictness, setProctoringStrictness] = useState(true);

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
          Security & Controls
        </Text>
        <SpringPressable onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: colors.surfaceSecondary }]}>
          {themeMode === 'dark' ? <Sun size={18} color="#FBBF24" /> : <Moon size={18} color="#475569" />}
        </SpringPressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Admin Persona Card */}
        <View
          style={[
            styles.adminCard,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.medium,
          ]}
        >
          <View style={styles.topRow}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View style={styles.details}>
              <Text style={[styles.name, AppleTypography.title3, { color: colors.textPrimary }]}>
                {user.name}
              </Text>
              <Badge label="Super Administrator" variant="warning" />
              <Text style={[styles.email, AppleTypography.footnote, { color: colors.textSecondary }]}>
                admin.controller@academylms.gov.in
              </Text>
            </View>
          </View>

          {/* Role Switcher */}
          <SpringPressable
            onPress={() => setRoleModalVisible(true)}
            style={[styles.roleSwitchCard, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
          >
            <View style={styles.roleSwitchLeft}>
              <ShieldAlert size={18} color="#F43F5E" />
              <View>
                <Text style={[styles.roleSwitchTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                  Role: ADMIN CONTROLLER
                </Text>
                <Text style={[styles.roleSwitchSubtitle, AppleTypography.caption1, { color: colors.textSecondary }]}>
                  Tap to switch to Student Aspirant or Teacher Mode
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color={colors.textSecondary} />
          </SpringPressable>
        </View>

        {/* Global Platform Toggles */}
        <View style={styles.sectionHeader}>
          <Sliders size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Platform Governance Toggles
          </Text>
        </View>

        <View style={[styles.togglesCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <View style={[styles.toggleRow, { borderBottomColor: colors.separator }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.toggleTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                Strict AI Proctoring
              </Text>
              <Text style={[styles.toggleSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
                Enforce tab-switch detection & camera checks during mock tests
              </Text>
            </View>
            <Switch
              value={proctoringStrictness}
              onValueChange={(val) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setProctoringStrictness(val);
              }}
              trackColor={{ false: '#334155', true: colors.accent }}
            />
          </View>

          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.toggleTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                Maintenance Mode
              </Text>
              <Text style={[styles.toggleSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
                Temporarily pause new enrollments for scheduled database backup
              </Text>
            </View>
            <Switch
              value={maintenanceMode}
              onValueChange={(val) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setMaintenanceMode(val);
                if (val) Alert.alert('Maintenance Mode Enabled', 'Non-admin users will see scheduled maintenance banner.');
              }}
              trackColor={{ false: '#334155', true: '#F43F5E' }}
            />
          </View>
        </View>

        {/* Audit & Security Log Feeds */}
        <View style={styles.sectionHeader}>
          <Shield size={18} color={colors.emerald} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            System Audit & Access Logs
          </Text>
        </View>

        <View style={[styles.logsCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          {[
            { action: 'Role Switcher Triggered', user: 'Admin User', time: 'Just now', ip: '103.21.244.12' },
            { action: 'Course Verification Completed', user: 'Dr. Sachin Deshmukh', time: '18m ago', ip: '49.36.120.4' },
            { action: 'Test Series Pass Purchased', user: 'Pooja Patil', time: '1h ago', ip: '157.34.88.20' },
            { action: 'Automated DB Backup Completed', user: 'System Worker', time: '3h ago', ip: 'Internal Cron' },
          ].map((log, idx) => (
            <View
              key={idx}
              style={[
                styles.logRow,
                {
                  borderBottomColor: colors.separator,
                  borderBottomWidth: idx < 3 ? 1 : 0,
                },
              ]}
            >
              <View style={styles.logIconCol}>
                <HardDrive size={16} color={colors.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.logAction, AppleTypography.subhead, { color: colors.textPrimary }]}>
                  {log.action}
                </Text>
                <Text style={[styles.logMeta, AppleTypography.caption2, { color: colors.textTertiary }]}>
                  By {log.user} • {log.ip}
                </Text>
              </View>
              <Text style={[styles.logTime, AppleTypography.caption2, { color: colors.textSecondary }]}>
                {log.time}
              </Text>
            </View>
          ))}
        </View>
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
  adminCard: {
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
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  details: {
    flex: 1,
  },
  name: {
    fontWeight: '800',
    marginBottom: 2,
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
  togglesCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    marginBottom: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
  },
  toggleTitle: {
    fontWeight: '700',
    marginBottom: 2,
  },
  toggleSub: {
    lineHeight: 18,
  },
  logsCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  logIconCol: {
    width: 32,
    alignItems: 'center',
  },
  logAction: {
    fontWeight: '600',
  },
  logMeta: {},
  logTime: {},
});
