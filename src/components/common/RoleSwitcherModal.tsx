import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from './SpringPressable';
import { UserRole } from '../../types';
import { GraduationCap, BookOpenCheck, ShieldAlert, Check, X } from 'lucide-react-native';

interface RoleSwitcherModalProps {
  visible: boolean;
  onClose: () => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({ visible, onClose }) => {
  const { user, switchRole, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const roles: { role: UserRole; title: string; subtitle: string; icon: any; color: string }[] = [
    {
      role: 'student',
      title: 'Student Mode',
      subtitle: 'Browse courses, watch lessons, track learning streak, and take quizzes.',
      icon: GraduationCap,
      color: '#3B82F6',
    },
    {
      role: 'teacher',
      title: 'Teacher Studio',
      subtitle: 'Manage courses, schedule live classes, create test exams, and see analytics.',
      icon: BookOpenCheck,
      color: '#8B5CF6',
    },
    {
      role: 'admin',
      title: 'Admin Control Center',
      subtitle: 'Platform overview, revenue charts, user management, and system approvals.',
      icon: ShieldAlert,
      color: '#F43F5E',
    },
  ];

  const handleSelectRole = (newRole: UserRole) => {
    switchRole(newRole);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={[styles.overlay, { backgroundColor: colors.overlay }]}
        activeOpacity={1}
        onPress={onClose}
      >
        <View
          style={[
            styles.sheet,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.medium,
          ]}
        >
          {/* Header */}
          <View style={styles.sheetHeader}>
            <View>
              <Text style={[styles.title, AppleTypography.title3, { color: colors.textPrimary }]}>
                Switch Experience
              </Text>
              <Text style={[styles.desc, AppleTypography.footnote, { color: colors.textSecondary }]}>
                Explore Academy LMS through different role perspectives
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: colors.surfaceSecondary }]}>
              <X size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Role Cards */}
          <View style={styles.rolesList}>
            {roles.map((item) => {
              const isSelected = user.role === item.role;
              const IconComponent = item.icon;

              return (
                <SpringPressable
                  key={item.role}
                  onPress={() => handleSelectRole(item.role)}
                  style={[
                    styles.roleCard,
                    {
                      backgroundColor: isSelected ? colors.surfaceSecondary : colors.surface,
                      borderColor: isSelected ? item.color : colors.border,
                      borderWidth: isSelected ? 2 : 1,
                    },
                  ]}
                >
                  <View style={[styles.iconBox, { backgroundColor: `${item.color}20` }]}>
                    <IconComponent size={24} color={item.color} />
                  </View>
                  <View style={styles.roleInfo}>
                    <Text style={[styles.roleTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                      {item.title}
                    </Text>
                    <Text style={[styles.roleSubtitle, AppleTypography.footnote, { color: colors.textSecondary }]}>
                      {item.subtitle}
                    </Text>
                  </View>
                  {isSelected && (
                    <View style={[styles.checkCircle, { backgroundColor: item.color }]}>
                      <Check size={14} color="#FFFFFF" strokeWidth={3} />
                    </View>
                  )}
                </SpringPressable>
              );
            })}
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: AppleRadius.xl,
    borderTopRightRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 24,
    paddingBottom: 40,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    fontWeight: '700',
  },
  desc: {
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rolesList: {
    gap: 12,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: AppleRadius.md,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontWeight: '600',
  },
  roleSubtitle: {
    marginTop: 2,
    lineHeight: 16,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
