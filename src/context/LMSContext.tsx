import React, { createContext, useContext, useState } from 'react';
import { Course, TestExam, TestResultAttempt, UserProfile, UserRole } from '../types';
import { mockCurrentUser, mockCourses, mockTests, mockShorts, mockLiveClasses } from '../data/mockData';
import * as Haptics from 'expo-haptics';

interface LMSContextType {
  user: UserProfile;
  courses: Course[];
  tests: TestExam[];
  testAttempts: TestResultAttempt[];
  themeMode: 'dark' | 'light';
  toggleTheme: () => void;
  switchRole: (newRole: UserRole) => void;
  enrollInCourse: (courseId: string) => void;
  markLessonComplete: (courseId: string, lessonId: string) => void;
  submitTestAttempt: (attempt: Omit<TestResultAttempt, 'id' | 'date'>) => TestResultAttempt;
  toggleLikeShort: (shortId: string) => void;
  toggleSaveShort: (shortId: string) => void;
  claimDailyCheckIn: () => boolean;
}

const LMSContext = createContext<LMSContextType | undefined>(undefined);

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(mockCurrentUser);
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [tests] = useState<TestExam[]>(mockTests);
  const [testAttempts, setTestAttempts] = useState<TestResultAttempt[]>([
    {
      id: 'att_1',
      testId: 'test_1',
      testTitle: 'UPSC Prelims GS-1 & Indian Polity All India Mock Test',
      totalMarks: 50,
      obtainedMarks: 46,
      percentage: 92,
      correctCount: 4,
      incorrectCount: 1,
      unattemptedCount: 0,
      timeSpentSeconds: 420,
      date: '2026-08-10',
      answers: {
        q1: { selectedOptionId: 'opt_1', isCorrect: true },
        q2: { selectedOptionId: 'opt_6', isCorrect: true },
        q3: { selectedOptionId: 'opt_11', isCorrect: true },
        q4: { selectedOptionId: 'opt_16', isCorrect: true },
        q5: { selectedOptionId: 'opt_17', isCorrect: false },
      }
    }
  ]);
  const [shorts, setShorts] = useState(mockShorts);
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const switchRole = (newRole: UserRole) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setUser((prev) => ({
      ...prev,
      role: newRole,
      name: newRole === 'teacher' ? 'Dr. Sachin Deshmukh (Faculty)' : newRole === 'admin' ? 'Examination Controller' : 'Aditya Sharma',
      avatar: newRole === 'teacher'
        ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
        : newRole === 'admin'
        ? 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
    }));
  };

  const claimDailyCheckIn = (): boolean => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setUser((prev) => ({
      ...prev,
      learningStreak: prev.learningStreak + 1,
      xpPoints: prev.xpPoints + 50,
      lastCheckInDate: new Date().toISOString().split('T')[0],
    }));
    return true;
  };

  const enrollInCourse = (courseId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, isEnrolled: true, progressPercentage: 0 } : c))
    );
    setUser((prev) => ({ ...prev, enrolledCoursesCount: prev.enrolledCoursesCount + 1 }));
  };

  const markLessonComplete = (courseId: string, lessonId: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCourses((prevCourses) =>
      prevCourses.map((c) => {
        if (c.id !== courseId) return c;

        let totalLessonsCount = 0;
        let completedCount = 0;

        const updatedModules = c.modules.map((m) => ({
          ...m,
          lessons: m.lessons.map((les) => {
            totalLessonsCount++;
            const isTarget = les.id === lessonId;
            const isCompleted = isTarget ? true : !!les.isCompleted;
            if (isCompleted) completedCount++;
            return isTarget ? { ...les, isCompleted: true } : les;
          })
        }));

        const newPercentage = totalLessonsCount > 0 ? Math.round((completedCount / totalLessonsCount) * 100) : 0;

        return {
          ...c,
          modules: updatedModules,
          progressPercentage: newPercentage,
          completedLessonsCount: completedCount,
        };
      })
    );

    setUser((prev) => ({ ...prev, xpPoints: prev.xpPoints + 20 }));
  };

  const submitTestAttempt = (attemptData: Omit<TestResultAttempt, 'id' | 'date'>): TestResultAttempt => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const newAttempt: TestResultAttempt = {
      ...attemptData,
      id: `att_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    setTestAttempts((prev) => [newAttempt, ...prev]);
    setUser((prev) => {
      const newAttemptsCount = prev.testsAttemptedCount + 1;
      const newAvg = Math.round(((prev.averageScore * prev.testsAttemptedCount) + newAttempt.percentage) / newAttemptsCount * 10) / 10;
      return {
        ...prev,
        testsAttemptedCount: newAttemptsCount,
        averageScore: newAvg,
        xpPoints: prev.xpPoints + Math.round(newAttempt.percentage * 1.5),
      };
    });

    return newAttempt;
  };

  const toggleLikeShort = (shortId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShorts((prev) =>
      prev.map((s) =>
        s.id === shortId
          ? { ...s, isLiked: !s.isLiked, likes: s.isLiked ? s.likes - 1 : s.likes + 1 }
          : s
      )
    );
  };

  const toggleSaveShort = (shortId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShorts((prev) =>
      prev.map((s) =>
        s.id === shortId ? { ...s, isSaved: !s.isSaved } : s
      )
    );
  };

  return (
    <LMSContext.Provider
      value={{
        user,
        courses,
        tests,
        testAttempts,
        themeMode,
        toggleTheme,
        switchRole,
        enrollInCourse,
        markLessonComplete,
        submitTestAttempt,
        toggleLikeShort,
        toggleSaveShort,
        claimDailyCheckIn,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
};

export const useLMS = () => {
  const context = useContext(LMSContext);
  if (!context) {
    throw new Error('useLMS must be used within an LMSProvider');
  }
  return context;
};
