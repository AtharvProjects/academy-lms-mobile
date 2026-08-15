import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  Users,
  Search,
  SlidersHorizontal,
  UserCheck,
  GraduationCap,
  Shield,
  MoreVertical,
  CheckCircle,
  XCircle,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { mockUsersDirectory, UserDirectoryItem } from '../../data/mockData';

export const AdminUsersScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<'all' | 'student' | 'teacher'>('all');

  const filteredUsers = mockUsersDirectory.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.targetExam.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || u.role === selectedRole;
    return matchesSearch && matchesRole;
  });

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
          Aspirants & Faculty
        </Text>
        <Text style={[styles.headerSub, AppleTypography.subhead, { color: colors.textSecondary }]}>
          User directory, subscription tiers & verification
        </Text>

        {/* Search Bar */}
        <View style={[styles.searchBox, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}>
          <Search size={18} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, AppleTypography.body, { color: colors.textPrimary }]}
            placeholder="Search by name, email, or target exam..."
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Role Pills */}
        <View style={styles.rolePillsRow}>
          {[
            { id: 'all', label: `All Users (${mockUsersDirectory.length})` },
            { id: 'student', label: 'Aspirants (3)' },
            { id: 'teacher', label: 'Faculty (2)' },
          ].map((tab) => {
            const isSelected = selectedRole === tab.id;
            return (
              <SpringPressable
                key={tab.id}
                onPress={() => setSelectedRole(tab.id as any)}
                style={[
                  styles.rolePill,
                  {
                    backgroundColor: isSelected ? colors.accent : colors.surface,
                    borderColor: isSelected ? colors.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.rolePillText,
                    AppleTypography.footnote,
                    { color: isSelected ? '#FFFFFF' : colors.textSecondary, fontWeight: isSelected ? '700' : '500' },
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
        {filteredUsers.map((user) => (
          <View
            key={user.id}
            style={[
              styles.userCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <Image source={{ uri: user.avatar }} style={styles.userAvatar} />

            <View style={styles.userInfo}>
              <View style={styles.userTopRow}>
                <Text style={[styles.userName, AppleTypography.headline, { color: colors.textPrimary }]}>
                  {user.name}
                </Text>
                <Badge
                  label={user.role === 'teacher' ? 'Faculty' : user.tier}
                  variant={user.role === 'teacher' ? 'purple' : user.tier === 'Super Batch' ? 'warning' : 'primary'}
                />
              </View>

              <Text style={[styles.userEmail, AppleTypography.footnote, { color: colors.textSecondary }]}>
                {user.email}
              </Text>
              <Text style={[styles.userExam, AppleTypography.caption1, { color: colors.accent }]}>
                🎯 {user.targetExam}
              </Text>

              <View style={styles.userFooter}>
                <Text style={[styles.userMeta, AppleTypography.caption2, { color: colors.textTertiary }]}>
                  Joined {user.joinedDate} • {user.status}
                </Text>
                {user.role === 'student' && (
                  <Text style={[styles.userMeta, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    {user.testsAttempted} Tests Taken
                  </Text>
                )}
              </View>
            </View>

            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                Alert.alert(user.name, `Manage permissions, change tier, or reset password.`);
              }}
              style={styles.actionBtn}
            >
              <MoreVertical size={18} color={colors.textSecondary} />
            </TouchableOpacity>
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
    marginBottom: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    height: 42,
    marginBottom: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
  },
  rolePillsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  rolePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
  },
  rolePillText: {},
  scrollContent: {
    padding: 16,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    marginBottom: 12,
    gap: 12,
  },
  userAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  userInfo: {
    flex: 1,
  },
  userTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  userName: {
    fontWeight: '700',
  },
  userEmail: {
    marginBottom: 2,
  },
  userExam: {
    fontWeight: '600',
    marginBottom: 4,
  },
  userFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  userMeta: {},
  actionBtn: {
    padding: 6,
  },
});
