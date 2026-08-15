import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { FileQuestion, Radio, Film, Award } from 'lucide-react-native';

export const QuickActionDock: React.FC = () => {
  const router = useRouter();
  const { themeMode, tests } = useLMS();
  const colors = AppleColors[themeMode];

  const actions = [
    {
      id: 'quiz',
      title: 'Daily Quiz',
      icon: FileQuestion,
      color: '#3B82F6',
      onPress: () => {
        if (tests.length > 0) {
          router.push(`/test/${tests[0].id}`);
        }
      },
    },
    {
      id: 'live',
      title: 'Live Class',
      icon: Radio,
      color: '#F43F5E',
      onPress: () => router.push('/(tabs)/live'),
    },
    {
      id: 'shorts',
      title: 'Shorts',
      icon: Film,
      color: '#8B5CF6',
      onPress: () => router.push('/(tabs)/shorts'),
    },
    {
      id: 'certs',
      title: 'Certificates',
      icon: Award,
      color: '#10B981',
      onPress: () => router.push('/(tabs)/profile'),
    },
  ];

  return (
    <View style={styles.container}>
      {actions.map((act) => {
        const IconComponent = act.icon;
        return (
          <SpringPressable
            key={act.id}
            onPress={act.onPress}
            style={[
              styles.item,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
              AppleShadow.soft,
            ]}
          >
            <View style={[styles.iconCircle, { backgroundColor: `${act.color}15` }]}>
              <IconComponent size={22} color={act.color} />
            </View>
            <Text
              style={[
                styles.title,
                AppleTypography.caption1,
                { color: colors.textPrimary },
              ]}
              numberOfLines={1}
            >
              {act.title}
            </Text>
          </SpringPressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
    gap: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  title: {
    fontWeight: '600',
  },
});
