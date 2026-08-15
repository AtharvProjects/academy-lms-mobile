import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors } from '../../src/theme';
import {
  Home,
  BookOpen,
  Film,
  Radio,
  User,
  LayoutDashboard,
  FileCheck,
  Award,
  ShieldAlert,
  Users,
  DollarSign,
  Shield,
} from 'lucide-react-native';

export default function TabLayout() {
  const { themeMode, user } = useLMS();
  const colors = AppleColors[themeMode];

  const isTeacher = user.role === 'teacher';
  const isAdmin = user.role === 'admin';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: isAdmin ? '#F43F5E' : isTeacher ? '#8B5CF6' : colors.accent,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          backgroundColor: colors.tabBarBg,
          borderTopWidth: 1,
          borderTopColor: colors.tabBarBorder,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      {/* Tab 1 */}
      <Tabs.Screen
        name="index"
        options={{
          title: isTeacher ? 'Studio' : isAdmin ? 'Governance' : 'Home',
          tabBarIcon: ({ color, focused }) =>
            isTeacher ? (
              <LayoutDashboard size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : isAdmin ? (
              <ShieldAlert size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : (
              <Home size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ),
        }}
      />

      {/* Tab 2 */}
      <Tabs.Screen
        name="courses"
        options={{
          title: isTeacher ? 'My Batches' : isAdmin ? 'Approvals' : 'Courses',
          tabBarIcon: ({ color, focused }) =>
            isAdmin ? (
              <FileCheck size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : (
              <BookOpen size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ),
        }}
      />

      {/* Tab 3 */}
      <Tabs.Screen
        name="shorts"
        options={{
          title: isTeacher ? 'Broadcast' : isAdmin ? 'Aspirants' : 'Shorts',
          tabBarIcon: ({ color, focused }) =>
            isTeacher ? (
              <Radio size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : isAdmin ? (
              <Users size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : (
              <Film size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ),
        }}
      />

      {/* Tab 4 */}
      <Tabs.Screen
        name="live"
        options={{
          title: isTeacher ? 'Assessments' : isAdmin ? 'Finances' : 'Live',
          tabBarIcon: ({ color, focused }) =>
            isTeacher ? (
              <FileCheck size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : isAdmin ? (
              <DollarSign size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : (
              <Radio size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ),
        }}
      />

      {/* Tab 5 */}
      <Tabs.Screen
        name="profile"
        options={{
          title: isTeacher ? 'Faculty' : isAdmin ? 'Admin' : 'Profile',
          tabBarIcon: ({ color, focused }) =>
            isTeacher ? (
              <Award size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : isAdmin ? (
              <Shield size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ) : (
              <User size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
            ),
        }}
      />
    </Tabs>
  );
}

