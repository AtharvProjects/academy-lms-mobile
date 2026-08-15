import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleTypography } from '../../theme';
import { SpringPressable } from './SpringPressable';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  transparent?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  rightAction,
  transparent = false,
}) => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top, 12) + 8,
          backgroundColor: transparent ? 'transparent' : colors.glass,
          borderBottomColor: transparent ? 'transparent' : colors.separator,
        },
      ]}
    >
      <View style={styles.contentRow}>
        {showBack ? (
          <SpringPressable
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: colors.surfaceSecondary }]}
          >
            <ChevronLeft size={22} color={colors.textPrimary} />
          </SpringPressable>
        ) : (
          <View style={styles.placeholder} />
        )}

        <View style={styles.titleContainer}>
          {title && (
            <Text
              style={[
                styles.title,
                AppleTypography.headline,
                { color: colors.textPrimary },
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
          )}
          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                AppleTypography.caption1,
                { color: colors.textSecondary },
              ]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          )}
        </View>

        <View style={styles.rightContainer}>
          {rightAction || <View style={styles.placeholder} />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    zIndex: 50,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 2,
    textAlign: 'center',
  },
  rightContainer: {
    minWidth: 38,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  placeholder: {
    width: 38,
  },
});
