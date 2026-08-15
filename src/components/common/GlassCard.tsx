import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow } from '../../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, elevated = false }) => {
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: elevated ? colors.surfaceElevated : colors.surface,
          borderColor: colors.border,
        },
        elevated ? AppleShadow.medium : AppleShadow.soft,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 16,
    overflow: 'hidden',
  },
});
