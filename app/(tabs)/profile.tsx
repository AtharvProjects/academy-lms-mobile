import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { RoleSwitcherModal } from '../../src/components/common/RoleSwitcherModal';
import { mockCertificates, mockLeaderboard } from '../../src/data/mockData';
import {
  Award,
  Flame,
  BookOpen,
  Trophy,
  Moon,
  Sun,
  Shield,
  Share2,
  CheckCircle,
  Sparkles,
  ChevronRight,
  X,
  QrCode,
} from 'lucide-react-native';
import { Badge } from '../../src/components/common/Badge';
import * as Haptics from 'expo-haptics';

import { TeacherProfileScreen } from '../../src/components/teacher/TeacherProfileScreen';
import { AdminProfileScreen } from '../../src/components/admin/AdminProfileScreen';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, testAttempts, themeMode, toggleTheme } = useLMS();
  const colors = AppleColors[themeMode];

  if (user.role === 'teacher') {
    return <TeacherProfileScreen />;
  }

  if (user.role === 'admin') {
    return <AdminProfileScreen />;
  }

  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [certModalVisible, setCertModalVisible] = useState(false);
  const [selectedCert, setSelectedCert] = useState(mockCertificates[0]);

  const handleOpenCert = (cert: typeof mockCertificates[0]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedCert(cert);
    setCertModalVisible(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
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
        <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
          My Profile
        </Text>
        <SpringPressable onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: colors.surfaceSecondary }]}>
          {themeMode === 'dark' ? <Sun size={18} color="#FBBF24" /> : <Moon size={18} color="#475569" />}
        </SpringPressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Profile Card */}
        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.medium,
          ]}
        >
          <View style={styles.profileTopRow}>
            <Image source={{ uri: user.avatar }} style={styles.profileAvatar} />
            <View style={styles.profileDetails}>
              <View style={styles.nameRow}>
                <Text style={[styles.profileName, AppleTypography.title3, { color: colors.textPrimary }]}>
                  {user.name}
                </Text>
                <Badge label={user.tier} variant="primary" />
              </View>
              <Text style={[styles.profileEmail, AppleTypography.footnote, { color: colors.textSecondary }]}>
                {user.email}
              </Text>
              <View style={styles.xpRow}>
                <Sparkles size={14} color="#8B5CF6" />
                <Text style={[styles.xpText, AppleTypography.subhead, { color: '#8B5CF6' }]}>
                  {user.xpPoints} Total XP
                </Text>
              </View>
            </View>
          </View>

          {/* Role Switcher Banner */}
          <SpringPressable
            onPress={() => setRoleModalVisible(true)}
            style={[styles.roleSwitchCard, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
          >
            <View style={styles.roleSwitchLeft}>
              <Shield size={18} color={colors.accent} />
              <View>
                <Text style={[styles.roleSwitchTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                  Current Persona: {user.role.toUpperCase()}
                </Text>
                <Text style={[styles.roleSwitchSubtitle, AppleTypography.caption1, { color: colors.textSecondary }]}>
                  Tap to switch between Student, Teacher, and Admin
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color={colors.textSecondary} />
          </SpringPressable>
        </View>

        {/* Stats 4-Grid */}
        <View style={styles.statsGrid}>
          {/* Streak */}
          <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <View style={[styles.statIconCircle, { backgroundColor: '#FEF3C7' }]}>
              <Flame size={20} color="#F59E0B" fill="#F59E0B" />
            </View>
            <Text style={[styles.statValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              {user.learningStreak}d
            </Text>
            <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Learning Streak
            </Text>
          </View>

          {/* Enrolled Courses */}
          <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <View style={[styles.statIconCircle, { backgroundColor: '#EFF6FF' }]}>
              <BookOpen size={20} color="#3B82F6" />
            </View>
            <Text style={[styles.statValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              {user.enrolledCoursesCount}
            </Text>
            <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Enrolled Courses
            </Text>
          </View>

          {/* Completed */}
          <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <View style={[styles.statIconCircle, { backgroundColor: '#D1FAE5' }]}>
              <CheckCircle size={20} color="#10B981" />
            </View>
            <Text style={[styles.statValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              {user.completedCoursesCount}
            </Text>
            <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Completed
            </Text>
          </View>

          {/* Quiz Score Avg */}
          <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <View style={[styles.statIconCircle, { backgroundColor: '#EDE9FE' }]}>
              <Trophy size={20} color="#8B5CF6" />
            </View>
            <Text style={[styles.statValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              {user.averageScore}%
            </Text>
            <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Quiz Average
            </Text>
          </View>
        </View>

        {/* Certificates Showcase */}
        <View style={styles.sectionHeader}>
          <Award size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Earned Certificates
          </Text>
        </View>

        {mockCertificates.map((cert) => (
          <SpringPressable
            key={cert.id}
            onPress={() => handleOpenCert(cert)}
            style={[
              styles.certCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <View style={styles.certIconBox}>
              <Award size={28} color="#F59E0B" />
            </View>
            <View style={styles.certInfo}>
              <Text style={[styles.certCourse, AppleTypography.headline, { color: colors.textPrimary }]}>
                {cert.courseTitle}
              </Text>
              <Text style={[styles.certDate, AppleTypography.footnote, { color: colors.textSecondary }]}>
                Issued {cert.issueDate} • {cert.grade}
              </Text>
            </View>
            <ChevronRight size={18} color={colors.textSecondary} />
          </SpringPressable>
        ))}

        {/* Leaderboard Section */}
        <View style={styles.sectionHeader}>
          <Trophy size={18} color="#F59E0B" />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Academy Leaderboard
          </Text>
        </View>

        <View
          style={[
            styles.leaderboardCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          {mockLeaderboard.map((player, idx) => {
            const isUser = player.name.includes('(You)');
            return (
              <View
                key={player.rank}
                style={[
                  styles.leaderboardRow,
                  {
                    backgroundColor: isUser ? colors.tintLight : 'transparent',
                    borderBottomColor: colors.separator,
                    borderBottomWidth: idx < mockLeaderboard.length - 1 ? 1 : 0,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.rankNumber,
                    AppleTypography.headline,
                    { color: player.rank === 1 ? '#F59E0B' : player.rank === 2 ? '#94A3B8' : player.rank === 3 ? '#CD7F32' : colors.textSecondary },
                  ]}
                >
                  #{player.rank}
                </Text>
                <Image source={{ uri: player.avatar }} style={styles.leaderboardAvatar} />
                <View style={styles.playerInfo}>
                  <Text style={[styles.playerName, AppleTypography.headline, { color: colors.textPrimary }]}>
                    {player.name}
                  </Text>
                  <Text style={[styles.playerStreak, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    🔥 {player.streak} day streak
                  </Text>
                </View>
                <View style={styles.playerXp}>
                  <Text style={[styles.playerXpText, AppleTypography.headline, { color: colors.accent }]}>
                    {player.xp} XP
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Role Switcher Modal */}
      <RoleSwitcherModal
        visible={roleModalVisible}
        onClose={() => setRoleModalVisible(false)}
      />

      {/* Certificate Viewer Modal */}
      <Modal
        visible={certModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCertModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: colors.overlay }]}>
          <View style={[styles.certModalCard, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }, AppleShadow.medium]}>
            <View style={styles.certModalHeader}>
              <Text style={[styles.certModalTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
                Verified Certificate
              </Text>
              <TouchableOpacity onPress={() => setCertModalVisible(false)}>
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Certificate Canvas Preview */}
            <View style={[styles.certCanvas, { backgroundColor: colors.surface, borderColor: '#F59E0B' }]}>
              <Award size={48} color="#F59E0B" style={{ alignSelf: 'center', marginBottom: 12 }} />
              <Text style={[styles.certOrg, AppleTypography.caption1, { color: colors.textSecondary }]}>
                ACADEMY LMS GLOBAL CERTIFICATION
              </Text>
              <Text style={[styles.certHeading, AppleTypography.headline, { color: colors.textPrimary }]}>
                Certificate of Excellence
              </Text>
              <Text style={[styles.certAwardedTo, AppleTypography.footnote, { color: colors.textSecondary }]}>
                Awarded to
              </Text>
              <Text style={[styles.certRecipient, AppleTypography.title2, { color: colors.accent }]}>
                {user.name}
              </Text>
              <Text style={[styles.certBodyText, AppleTypography.footnote, { color: colors.textSecondary }]}>
                for outstanding completion and mastery of
              </Text>
              <Text style={[styles.certCourseName, AppleTypography.headline, { color: colors.textPrimary }]}>
                {selectedCert.courseTitle}
              </Text>
              <View style={styles.certFooterRow}>
                <View>
                  <Text style={[styles.certSigner, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    Instructor: {selectedCert.instructorName}
                  </Text>
                  <Text style={[styles.certId, AppleTypography.caption2, { color: colors.textTertiary }]}>
                    ID: {selectedCert.certificateNumber}
                  </Text>
                </View>
                <QrCode size={40} color={colors.textPrimary} />
              </View>
            </View>

            <SpringPressable
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                setCertModalVisible(false);
              }}
              style={[styles.shareCertBtn, { backgroundColor: colors.accent }]}
            >
              <Share2 size={16} color="#FFFFFF" />
              <Text style={[styles.shareCertBtnText, AppleTypography.headline, { color: '#FFFFFF' }]}>
                Share & Export Certificate
              </Text>
            </SpringPressable>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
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
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  profileCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 18,
    marginBottom: 16,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  profileName: {
    fontWeight: '700',
  },
  profileEmail: {
    marginBottom: 6,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  xpText: {
    fontWeight: '700',
  },
  roleSwitchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: AppleRadius.md,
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
  roleSwitchSubtitle: {
    marginTop: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    width: '48%',
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  statIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontWeight: '800',
    marginBottom: 2,
  },
  statLabel: {
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  certCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginBottom: 12,
  },
  certIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  certInfo: {
    flex: 1,
  },
  certCourse: {
    fontWeight: '700',
    marginBottom: 2,
  },
  certDate: {},
  leaderboardCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  rankNumber: {
    width: 32,
    fontWeight: '800',
  },
  leaderboardAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontWeight: '600',
  },
  playerStreak: {
    marginTop: 2,
  },
  playerXp: {
    alignItems: 'flex-end',
  },
  playerXpText: {
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  certModalCard: {
    width: '100%',
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 20,
  },
  certModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  certModalTitle: {
    fontWeight: '700',
  },
  certCanvas: {
    borderRadius: AppleRadius.lg,
    borderWidth: 2,
    padding: 20,
    alignItems: 'center',
    marginBottom: 18,
  },
  certOrg: {
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  certHeading: {
    fontWeight: '800',
    marginBottom: 12,
  },
  certAwardedTo: {
    marginBottom: 4,
  },
  certRecipient: {
    fontWeight: '800',
    marginBottom: 8,
  },
  certBodyText: {
    marginBottom: 4,
  },
  certCourseName: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  certFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 12,
  },
  certSigner: {
    fontWeight: '600',
  },
  certId: {
    marginTop: 2,
  },
  shareCertBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  shareCertBtnText: {
    fontWeight: '700',
  },
});
