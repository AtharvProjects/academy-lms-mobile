import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppleRadius, AppleTypography } from '../../theme';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'purple' | 'neutral';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'primary', icon }) => {
  const getStyles = () => {
    switch (variant) {
      case 'success':
        return { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981' };
      case 'warning':
        return { bg: 'rgba(245, 158, 11, 0.15)', text: '#F59E0B' };
      case 'purple':
        return { bg: 'rgba(139, 92, 246, 0.15)', text: '#8B5CF6' };
      case 'neutral':
        return { bg: 'rgba(148, 163, 184, 0.15)', text: '#94A3B8' };
      default:
        return { bg: 'rgba(59, 130, 246, 0.15)', text: '#3B82F6' };
    }
  };

  const styleConfig = getStyles();

  return (
    <View style={[styles.badge, { backgroundColor: styleConfig.bg }]}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[styles.label, AppleTypography.caption2, { color: styleConfig.text }]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: AppleRadius.sm,
    alignSelf: 'flex-start',
  },
  iconContainer: {
    marginRight: 4,
  },
  label: {
    fontWeight: '600',
  },
});
