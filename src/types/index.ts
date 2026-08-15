export type UserRole = 'student' | 'teacher' | 'admin';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type ContentType = 'video' | 'pdf' | 'notes' | 'quiz';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  learningStreak: number;
  xpPoints: number;
  enrolledCoursesCount: number;
  completedCoursesCount: number;
  testsAttemptedCount: number;
  averageScore: number;
  lastCheckInDate?: string;
  tier: 'Free' | 'Pro' | 'Enterprise';
}

export interface SubjectCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  courseCount: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  durationMinutes: number;
  videoUrl?: string;
  thumbnailUrl?: string;
  pdfUrl?: string;
  notesContent?: string;
  orderIndex: number;
  isFreePreview: boolean;
  isCompleted?: boolean;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  orderIndex: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  thumbnailUrl: string;
  categoryId: string;
  categoryName: string;
  difficulty: DifficultyLevel;
  price: number;
  isFree: boolean;
  durationHours: number;
  totalLessons: number;
  totalStudents: number;
  rating: number;
  reviewCount: number;
  instructorName: string;
  instructorTitle: string;
  instructorAvatar: string;
  isEnrolled?: boolean;
  progressPercentage?: number;
  completedLessonsCount?: number;
  lastLessonId?: string;
  modules: CourseModule[];
}

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: QuestionOption[];
  explanation: string;
  topic: string;
  difficulty: DifficultyLevel;
  marks: number;
  negativeMarks: number;
}

export interface TestExam {
  id: string;
  title: string;
  description: string;
  courseId?: string;
  courseTitle?: string;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  passingMarks: number;
  negativeMarking: boolean;
  negativeMarksValue: number;
  questions: QuizQuestion[];
}

export interface TestResultAttempt {
  id: string;
  testId: string;
  testTitle: string;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeSpentSeconds: number;
  date: string;
  answers: Record<string, { selectedOptionId: string; isCorrect: boolean }>;
}

export interface ShortVideo {
  id: string;
  title: string;
  caption: string;
  videoUrl: string;
  thumbnailUrl: string;
  authorName: string;
  authorAvatar: string;
  likes: number;
  commentsCount: number;
  shares: number;
  category: string;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface LiveClass {
  id: string;
  title: string;
  instructor: string;
  instructorAvatar: string;
  scheduledAt: string;
  durationMinutes: number;
  isLiveNow: boolean;
  viewersCount: number;
  courseTitle: string;
  meetingLink: string;
}

export interface CertificateItem {
  id: string;
  courseTitle: string;
  issueDate: string;
  certificateNumber: string;
  instructorName: string;
  grade: string;
}
