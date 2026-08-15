import { Course, SubjectCategory, TestExam, ShortVideo, LiveClass, UserProfile, CertificateItem } from '../types';

export const mockCurrentUser: UserProfile = {
  id: 'usr_1',
  name: 'Aditya Sharma',
  email: 'aditya.sharma@upscaspirant.in',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  learningStreak: 18,
  xpPoints: 4850,
  enrolledCoursesCount: 4,
  completedCoursesCount: 1,
  testsAttemptedCount: 8,
  averageScore: 89.5,
  lastCheckInDate: new Date().toISOString().split('T')[0],
  tier: 'Pro',
};

export const mockCategories: SubjectCategory[] = [
  { id: 'cat_all', name: 'All Exams', icon: 'Sparkles', color: '#6366F1', courseCount: 28 },
  { id: 'cat_polity', name: 'Indian Polity & Governance', icon: 'Shield', color: '#3B82F6', courseCount: 10 },
  { id: 'cat_mpsc_rajyaseva', name: 'MPSC Rajyaseva & Combine', icon: 'Award', color: '#F59E0B', courseCount: 8 },
  { id: 'cat_upsc_gs', name: 'UPSC GS Foundation', icon: 'BookOpen', color: '#8B5CF6', courseCount: 7 },
  { id: 'cat_csat', name: 'CSAT & Aptitude', icon: 'Cpu', color: '#10B981', courseCount: 5 },
  { id: 'cat_current_affairs', name: 'Current Affairs & Editorial', icon: 'Globe', color: '#EC4899', courseCount: 6 },
];

export const mockCourses: Course[] = [
  {
    id: 'course_1',
    title: 'UPSC CSE 2026: Comprehensive Indian Polity & Constitution Masterclass',
    slug: 'upsc-cse-indian-polity-constitution-masterclass',
    shortDescription: 'Master Laxmikanth, Landmark SC Judgments, Articles, Amendments & Mains Answer Writing.',
    description: 'A complete GS Paper-II & Prelims module for UPSC CSE and MPSC Rajyaseva. Master the Preamble, Fundamental Rights, Directive Principles, Parliamentary Procedures, Judiciary Independence, Federalism, and landmark constitutional doctrines with rigorous PYQ analysis.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat_polity',
    categoryName: 'Indian Polity & Governance',
    difficulty: 'Intermediate',
    price: 3499,
    isFree: false,
    durationHours: 38.5,
    totalLessons: 52,
    totalStudents: 3420,
    rating: 4.95,
    reviewCount: 640,
    instructorName: 'Dr. Sachin Deshmukh',
    instructorTitle: 'Ex-Civil Servant & Senior GS Faculty',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    isEnrolled: true,
    progressPercentage: 68,
    completedLessonsCount: 35,
    lastLessonId: 'les_1_3',
    modules: [
      {
        id: 'mod_1',
        courseId: 'course_1',
        title: 'Module 1: Constitutional Framework & Fundamental Rights',
        orderIndex: 1,
        lessons: [
          {
            id: 'les_1_1',
            moduleId: 'mod_1',
            title: 'Making of the Constitution & Preamble Philosophy',
            description: 'Constituent Assembly debates, Objectives Resolution, and key philosophical tenets of the Indian Sovereign Democratic Republic.',
            durationMinutes: 28,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            orderIndex: 1,
            isFreePreview: true,
            isCompleted: true,
            notesContent: 'Key Prelims & Mains Takeaways:\n- Berubari Union Case (1960) vs Kesavananda Bharati (1973) on Preamble status\n- 42nd Constitutional Amendment Act 1976 added "Socialist, Secular, and Integrity"\n- Preamble is a key to the minds of Constitution-makers but non-justiciable directly',
          },
          {
            id: 'les_1_2',
            moduleId: 'mod_1',
            title: 'Fundamental Rights (Articles 12 to 35) & Writs Jurisdiction',
            description: 'Deep dive into Article 14, 19, 21 Right to Privacy (Puttaswamy judgment), and Article 32 constitutional remedies.',
            durationMinutes: 34,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            orderIndex: 2,
            isFreePreview: false,
            isCompleted: true,
            notesContent: 'Articles 14-18 (Right to Equality), 19-22 (Right to Freedom), 23-24 (Against Exploitation), 25-28 (Freedom of Religion), 29-30 (Cultural & Educational), 32 (Constitutional Remedies).',
          },
          {
            id: 'les_1_3',
            moduleId: 'mod_1',
            title: 'Basic Structure Doctrine & Judicial Review',
            description: 'Evolution of Basic Structure from Shankari Prasad, Golaknath, Kesavananda Bharati to Minerva Mills and Waman Rao.',
            durationMinutes: 30,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            orderIndex: 3,
            isFreePreview: false,
            isCompleted: false,
            notesContent: 'Basic Structure cannot be abrogated even under Article 368 constituent power. Elements include Supremacy of Constitution, Rule of Law, Separation of Powers, Judicial Review, and Federalism.',
          },
        ]
      },
      {
        id: 'mod_2',
        courseId: 'course_1',
        title: 'Module 2: Parliamentary Machinery & Centre-State Relations',
        orderIndex: 2,
        lessons: [
          {
            id: 'les_2_1',
            moduleId: 'mod_2',
            title: 'Union Executive, Parliament Procedures & Money Bills',
            description: 'Presidential powers, Article 110 Money Bills, Parliamentary Committees (PAC, Estimates, CoPU), and Guillotine.',
            durationMinutes: 42,
            orderIndex: 1,
            isFreePreview: false,
            isCompleted: false,
            notesContent: 'Speaker certificate on Money Bill is conclusive in Parliament. Rajya Sabha has only 14 days to recommend amendments.',
          },
          {
            id: 'les_2_2',
            moduleId: 'mod_2',
            title: 'Centre-State Relations & Emergency Provisions (Art 352, 356, 360)',
            description: 'Sarkaria & Punchhi Commission recommendations, President Rule safeguards post-S.R. Bommai judgment.',
            durationMinutes: 36,
            orderIndex: 2,
            isFreePreview: false,
            isCompleted: false,
            notesContent: 'S.R. Bommai (1994) placed Article 356 proclamation under judicial review and made floor test mandatory.',
          }
        ]
      }
    ]
  },
  {
    id: 'course_2',
    title: 'MPSC Rajyaseva & Combine: Maharashtra History, Geography & Administration',
    slug: 'mpsc-rajyaseva-maharashtra-comprehensive',
    shortDescription: 'In-depth coverage of Maharashtra socio-religious reform movements, Sahyadri geography, and district administration.',
    description: 'Tailored specifically for MPSC Prelims and Mains (GS-1 & GS-2). Detailed exploration of 19th-century social reformers (Jyotirao Phule, Dr. B.R. Ambedkar, Chhatrapati Shahu Maharaj), Maharashtra physical geomorphology, river drainage systems (Godavari, Krishna, Bhima), and Panchayati Raj in Maharashtra (73rd/74th Amendments & 3-tier structure).',
    thumbnailUrl: 'https://images.unsplash.com/photo-1577985051167-0d49eec21977?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat_mpsc_rajyaseva',
    categoryName: 'MPSC Rajyaseva & Combine',
    difficulty: 'Intermediate',
    price: 2899,
    isFree: false,
    durationHours: 32.0,
    totalLessons: 44,
    totalStudents: 2890,
    rating: 4.96,
    reviewCount: 480,
    instructorName: 'Prof. Rajesh Kadam',
    instructorTitle: 'MPSC State Rank Holder & Administrative Mentor',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    isEnrolled: true,
    progressPercentage: 45,
    completedLessonsCount: 20,
    lastLessonId: 'les_m1_2',
    modules: [
      {
        id: 'mod_m1',
        courseId: 'course_2',
        title: 'Module 1: 19th & 20th Century Social Reformers of Maharashtra',
        orderIndex: 1,
        lessons: [
          {
            id: 'les_m1_1',
            moduleId: 'mod_m1',
            title: 'Mahatma Jyotirao Phule & Satyashodhak Samaj Movement',
            description: 'Establishment of Satyashodhak Samaj (1873), Bhide Wada girls school, and literary contributions (Gulamgiri, Sarvajanik Satya Dharma).',
            durationMinutes: 32,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
            orderIndex: 1,
            isFreePreview: true,
            isCompleted: true,
            notesContent: 'Key MPSC Points:\n- 1848: First school for girls at Bhide Wada, Pune\n- 1873: Satyashodhak Samaj founded\n- 1888: Conferred the title "Mahatma" by Vithalrao Krishnaji Vandekar in Bombay',
          },
          {
            id: 'les_m1_2',
            moduleId: 'mod_m1',
            title: 'Rajarshi Chhatrapati Shahu Maharaj: Affirmative Action & Education',
            description: '1902 historic 50% reservation declaration in Kolhapur, hostel network, and support to Dr. Ambedkar’s Mooknayak.',
            durationMinutes: 28,
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
            orderIndex: 2,
            isFreePreview: false,
            isCompleted: false,
            notesContent: '1902: First state to enforce 50% affirmative action for backward communities in Kolhapur princely administration.',
          }
        ]
      }
    ]
  },
  {
    id: 'course_3',
    title: 'UPSC CSAT Paper-II: Quantitative Aptitude & Analytical Reasoning',
    slug: 'upsc-csat-quantitative-reasoning-speed-tricks',
    shortDescription: 'Crack CSAT with speed math, critical reading comprehension, and logical deduction techniques.',
    description: 'Ensure CSAT is never a hurdle in your UPSC Prelims. Comprehensive coverage of number systems, permutations & combinations, data sufficiency, syllogisms, and assumption/inference-based reading comprehension with past 10 years UPSC PYQ breakdowns.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat_csat',
    categoryName: 'CSAT & Aptitude',
    difficulty: 'Intermediate',
    price: 1999,
    isFree: false,
    durationHours: 24.0,
    totalLessons: 36,
    totalStudents: 4120,
    rating: 4.92,
    reviewCount: 512,
    instructorName: 'Prof. Sneha Kulkarni',
    instructorTitle: 'CSAT Quant & Reasoning Specialist (Ex-IIM)',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    isEnrolled: false,
    progressPercentage: 0,
    completedLessonsCount: 0,
    modules: [
      {
        id: 'mod_ai1',
        courseId: 'course_3',
        title: 'Module 1: Number Systems & UPSC Quant PYQ Secrets',
        orderIndex: 1,
        lessons: [
          {
            id: 'les_ai_1',
            moduleId: 'mod_ai1',
            title: 'Divisibility Rules, Unit Digits & Remainder Theorems in CSAT',
            durationMinutes: 26,
            orderIndex: 1,
            isFreePreview: true,
            isCompleted: false,
            notesContent: 'Euler Totient theorem and cyclicity methods for large power remainder problems in UPSC Prelims CSAT.',
          }
        ]
      }
    ]
  },
  {
    id: 'course_4',
    title: 'Daily Current Affairs 360° & The Hindu / Indian Express Editorial Analysis',
    slug: 'daily-current-affairs-editorial-analysis-upsc-mpsc',
    shortDescription: 'Daily news synthesis, PIB summaries, economic survey insights, and Prelims booster MCQs.',
    description: 'Comprehensive multi-dimensional analysis of national and international affairs. Interlinks static syllabus (Polity, Economy, Environment, Science & Tech) with daily newspaper editorials for Mains GS papers.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&auto=format&fit=crop&q=80',
    categoryId: 'cat_current_affairs',
    categoryName: 'Current Affairs & Editorial',
    difficulty: 'Beginner',
    price: 0,
    isFree: true,
    durationHours: 15.0,
    totalLessons: 30,
    totalStudents: 6250,
    rating: 4.98,
    reviewCount: 920,
    instructorName: 'Vikramaditya Roy',
    instructorTitle: 'Editor-in-Chief & GS Mains Analyst',
    instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    isEnrolled: true,
    progressPercentage: 100,
    completedLessonsCount: 30,
    modules: [
      {
        id: 'mod_d1',
        courseId: 'course_4',
        title: 'Module 1: Environmental Conventions & International Treaties',
        orderIndex: 1,
        lessons: [
          {
            id: 'les_d_1',
            moduleId: 'mod_d1',
            title: 'COP Climate Summits, Carbon Markets & India’s Net Zero Target',
            durationMinutes: 20,
            orderIndex: 1,
            isFreePreview: true,
            isCompleted: true,
            notesContent: 'India’s Panchamrit targets from COP26 Glasgow: 500GW non-fossil capacity by 2030, 50% energy from renewables, reduction of 1 billion tonnes carbon emissions, carbon intensity reduction by 45%, and Net Zero by 2070.',
          }
        ]
      }
    ]
  }
];

export const mockTests: TestExam[] = [
  {
    id: 'test_1',
    title: 'UPSC Prelims GS-1 & Indian Polity All India Mock Test',
    description: 'Authentic civil services test matching UPSC & MPSC standards with 1/3rd negative marking, statement-based MCQs, and in-depth explanations.',
    courseId: 'course_1',
    courseTitle: 'UPSC CSE 2026: Comprehensive Indian Polity & Constitution Masterclass',
    durationMinutes: 15,
    totalQuestions: 5,
    totalMarks: 50,
    passingMarks: 33,
    negativeMarking: true,
    negativeMarksValue: 2,
    questions: [
      {
        id: 'q1',
        questionText: 'With reference to the Indian Constitution, consider the following statements regarding the "Basic Structure" doctrine:\n\n1. It was propounded by the Supreme Court in the Kesavananda Bharati case (1973).\n2. The term "Basic Structure" is explicitly defined under Article 368 of the Constitution.\n\nWhich of the statements given above is/are correct?',
        topic: 'Constitutional Law',
        difficulty: 'Intermediate',
        marks: 10,
        negativeMarks: 2,
        explanation: 'Statement 1 is correct: The Supreme Court propounded the Basic Structure doctrine in Kesavananda Bharati v. State of Kerala (1973). Statement 2 is incorrect: The Constitution does NOT define or mention "Basic Structure"; it is a judicial innovation.',
        options: [
          { id: 'opt_1', text: '1 only', isCorrect: true },
          { id: 'opt_2', text: '2 only', isCorrect: false },
          { id: 'opt_3', text: 'Both 1 and 2', isCorrect: false },
          { id: 'opt_4', text: 'Neither 1 nor 2', isCorrect: false },
        ]
      },
      {
        id: 'q2',
        questionText: 'Who among the following founded the "Satyashodhak Samaj" in 1873 in Pune to promote social equality, education, and fight caste discrimination in Maharashtra?',
        topic: 'Maharashtra History & Reformers',
        difficulty: 'Beginner',
        marks: 10,
        negativeMarks: 2,
        explanation: 'Mahatma Jyotirao Phule established the Satyashodhak Samaj on 24 September 1873 in Pune to emancipate oppressed classes and promote women’s education.',
        options: [
          { id: 'opt_5', text: 'Gopal Ganesh Agarkar', isCorrect: false },
          { id: 'opt_6', text: 'Mahatma Jyotirao Phule', isCorrect: true },
          { id: 'opt_7', text: 'Rajarshi Chhatrapati Shahu Maharaj', isCorrect: false },
          { id: 'opt_8', text: 'Justice Mahadev Govind Ranade', isCorrect: false },
        ]
      },
      {
        id: 'q3',
        questionText: 'Which constitutional writ is issued by the Supreme Court or High Court to restrain an inferior court or tribunal from usurping jurisdiction that it does not legally possess?',
        topic: 'Fundamental Rights & Writs',
        difficulty: 'Intermediate',
        marks: 10,
        negativeMarks: 2,
        explanation: 'The writ of Prohibition is issued by a superior court to a subordinate court or tribunal to prevent it from exceeding its jurisdiction. Unlike Mandamus, which commands activity, Prohibition commands inactivity.',
        options: [
          { id: 'opt_9', text: 'Habeas Corpus', isCorrect: false },
          { id: 'opt_10', text: 'Quo-Warranto', isCorrect: false },
          { id: 'opt_11', text: 'Prohibition', isCorrect: true },
          { id: 'opt_12', text: 'Certiorari', isCorrect: false },
        ]
      },
      {
        id: 'q4',
        questionText: 'Regarding a "Money Bill" under Article 110 of the Indian Constitution, which of the following statements is INCORRECT?',
        topic: 'Union Parliament',
        difficulty: 'Intermediate',
        marks: 10,
        negativeMarks: 2,
        explanation: 'Under Article 111, the President may give assent or withhold assent to a Money Bill, but CANNOT return a Money Bill to the houses for reconsideration because it is introduced with prior Presidential recommendation.',
        options: [
          { id: 'opt_13', text: 'It can only be introduced in the Lok Sabha with prior presidential recommendation', isCorrect: false },
          { id: 'opt_14', text: 'The Rajya Sabha has only 14 days to return the bill with or without recommendations', isCorrect: false },
          { id: 'opt_15', text: 'The Speaker of the Lok Sabha has final authority to certify whether a bill is a Money Bill', isCorrect: false },
          { id: 'opt_16', text: 'The President has the power to return a Money Bill to Parliament for reconsideration', isCorrect: true },
        ]
      },
      {
        id: 'q5',
        questionText: '[CSAT Aptitude] In an examination, a candidate scores 4 marks for every correct answer and loses 1 mark for every wrong answer. If he attempts all 80 questions and scores 220 marks, how many questions did he answer correctly?',
        topic: 'CSAT Quantitative Aptitude',
        difficulty: 'Intermediate',
        marks: 10,
        negativeMarks: 2,
        explanation: 'Let correct answers be C and wrong answers be (80 - C). Total marks: 4(C) - 1(80 - C) = 220 => 4C - 80 + C = 220 => 5C = 300 => C = 60 correct answers.',
        options: [
          { id: 'opt_17', text: '52', isCorrect: false },
          { id: 'opt_18', text: '60', isCorrect: true },
          { id: 'opt_19', text: '64', isCorrect: false },
          { id: 'opt_20', text: '58', isCorrect: false },
        ]
      }
    ]
  }
];

export const mockShorts: ShortVideo[] = [
  {
    id: 'short_1',
    title: 'How to Remember 12 Schedules of Indian Constitution',
    caption: 'Mnemonic "TEARS OF OLD PM" explained in 45 seconds! Guaranteed 2 marks in UPSC & MPSC Prelims. #upsc #mpsc #polity #civilservices',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
    authorName: 'Dr. Sachin Deshmukh',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    likes: 4820,
    commentsCount: 215,
    shares: 890,
    category: 'Polity Mnemonics',
    isLiked: true,
    isSaved: true,
  },
  {
    id: 'short_2',
    title: 'CSAT Speed Trick: Remainder of Huge Powers',
    caption: 'Euler Totient and Cyclicity method to solve large exponents in 10 seconds! #csat #upscprelims #aptitude',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80',
    authorName: 'Prof. Sneha Kulkarni',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    likes: 3450,
    commentsCount: 142,
    shares: 560,
    category: 'CSAT Tricks',
    isLiked: false,
    isSaved: false,
  },
  {
    id: 'short_3',
    title: 'Maharashtra Social Reformers Timeline & Works',
    caption: 'Key literary works of Jyotirao Phule (Gulamgiri), Agarkar (Sudharak) & Dr. Ambedkar (Mooknayak). #mpsc #rajyaseva #combine',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1577985051167-0d49eec21977?w=600&auto=format&fit=crop&q=80',
    authorName: 'Prof. Rajesh Kadam',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    likes: 5610,
    commentsCount: 380,
    shares: 1240,
    category: 'MPSC History',
    isLiked: true,
    isSaved: true,
  }
];

export const mockLiveClasses: LiveClass[] = [
  {
    id: 'live_1',
    title: 'Live GS Mains Answer Writing & PYQ Evaluation (2018-2025)',
    instructor: 'Dr. Sachin Deshmukh',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    scheduledAt: 'Today, 7:00 PM IST',
    durationMinutes: 90,
    isLiveNow: true,
    viewersCount: 642,
    courseTitle: 'UPSC CSE 2026: Comprehensive Indian Polity & Constitution Masterclass',
    meetingLink: 'https://meet.google.com/upsc-live-mains',
  },
  {
    id: 'live_2',
    title: 'MPSC Rajyaseva Combine Strategy & Maharashtra Geography Doubt Session',
    instructor: 'Prof. Rajesh Kadam',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    scheduledAt: 'Tomorrow, 6:30 PM IST',
    durationMinutes: 60,
    isLiveNow: false,
    viewersCount: 0,
    courseTitle: 'MPSC Rajyaseva & Combine: Maharashtra History, Geography & Administration',
    meetingLink: 'https://meet.google.com/mpsc-combine-live',
  }
];

export const mockCertificates: CertificateItem[] = [
  {
    id: 'cert_1',
    courseTitle: 'UPSC CSE Comprehensive Indian Polity & Constitution',
    issueDate: 'August 02, 2026',
    certificateNumber: 'MPSC-UPSC-2026-98124',
    instructorName: 'Dr. Sachin Deshmukh',
    grade: 'Distinction (AIR Top 1% Mock Rank)',
  }
];

export const mockLeaderboard = [
  { rank: 1, name: 'Pooja Patil (Pune - MPSC)', xp: 6420, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', streak: 34 },
  { rank: 2, name: 'Rohan Shinde (Mumbai - UPSC)', xp: 5890, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', streak: 28 },
  { rank: 3, name: 'Aditya Sharma (You)', xp: 4850, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', streak: 18 },
  { rank: 4, name: 'Ananya Deshmukh (Nagpur - Combine)', xp: 4120, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', streak: 14 },
  { rank: 5, name: 'Saurabh Joshi (Delhi - GS Mains)', xp: 3780, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', streak: 11 },
];

export interface UserDirectoryItem {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  targetExam: string;
  tier: 'Free' | 'Pro' | 'Super Batch';
  avatar: string;
  joinedDate: string;
  status: 'Active' | 'Pending Review' | 'Suspended';
  testsAttempted: number;
}

export const mockUsersDirectory: UserDirectoryItem[] = [
  {
    id: 'usr_dir_1',
    name: 'Aditya Sharma',
    email: 'aditya.sharma@upscaspirant.in',
    role: 'student',
    targetExam: 'UPSC CSE 2026',
    tier: 'Pro',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    joinedDate: 'July 2026',
    status: 'Active',
    testsAttempted: 8,
  },
  {
    id: 'usr_dir_2',
    name: 'Pooja Patil',
    email: 'pooja.patil@mpsc.ac.in',
    role: 'student',
    targetExam: 'MPSC Rajyaseva GS-1',
    tier: 'Super Batch',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    joinedDate: 'May 2026',
    status: 'Active',
    testsAttempted: 14,
  },
  {
    id: 'usr_dir_3',
    name: 'Dr. Sachin Deshmukh',
    email: 'dr.deshmukh@upscacademy.in',
    role: 'teacher',
    targetExam: 'Indian Polity & Ethics Faculty',
    tier: 'Pro',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    joinedDate: 'Jan 2025',
    status: 'Active',
    testsAttempted: 0,
  },
  {
    id: 'usr_dir_4',
    name: 'Rohan Shinde',
    email: 'rohan.shinde@iasdream.in',
    role: 'student',
    targetExam: 'UPSC CSE & CSAT',
    tier: 'Pro',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    joinedDate: 'Aug 2026',
    status: 'Active',
    testsAttempted: 6,
  },
  {
    id: 'usr_dir_5',
    name: 'Prof. Sneha Kulkarni',
    email: 'sneha.kulkarni@csat.in',
    role: 'teacher',
    targetExam: 'CSAT Quant Specialist',
    tier: 'Super Batch',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    joinedDate: 'Feb 2025',
    status: 'Active',
    testsAttempted: 0,
  },
];

export interface FinancialTransaction {
  id: string;
  title: string;
  category: 'Subscription' | 'Course Sale' | 'Faculty Payout' | 'Mock Test Fee';
  amount: number;
  type: 'credit' | 'debit';
  date: string;
  gateway: 'Razorpay' | 'Stripe UPI' | 'Direct Bank';
  status: 'Completed' | 'Processing';
}

export const mockAdminTransactions: FinancialTransaction[] = [
  {
    id: 'tx_101',
    title: 'Super Batch Subscription (Pooja Patil)',
    category: 'Subscription',
    amount: 7999,
    type: 'credit',
    date: 'Today, 09:42 AM',
    gateway: 'Razorpay',
    status: 'Completed',
  },
  {
    id: 'tx_102',
    title: 'Polity Masterclass Enrollment (Rohan S.)',
    category: 'Course Sale',
    amount: 3499,
    type: 'credit',
    date: 'Today, 08:15 AM',
    gateway: 'Stripe UPI',
    status: 'Completed',
  },
  {
    id: 'tx_103',
    title: 'Monthly Faculty Honorarium (Dr. Deshmukh)',
    category: 'Faculty Payout',
    amount: 45000,
    type: 'debit',
    date: 'Yesterday',
    gateway: 'Direct Bank',
    status: 'Completed',
  },
  {
    id: 'tx_104',
    title: 'CSAT Test Series Pass (Aditya Sharma)',
    category: 'Mock Test Fee',
    amount: 1499,
    type: 'credit',
    date: 'Aug 11, 2026',
    gateway: 'Razorpay',
    status: 'Completed',
  },
];

export interface TeacherStudentSubmission {
  id: string;
  studentName: string;
  testTitle: string;
  scoreMarks: number;
  totalMarks: number;
  percentage: number;
  submittedAt: string;
  needsReview: boolean;
  avatar: string;
}

export const mockTeacherSubmissions: TeacherStudentSubmission[] = [
  {
    id: 'sub_1',
    studentName: 'Pooja Patil',
    testTitle: 'UPSC Prelims GS-1 & Indian Polity All India Mock Test',
    scoreMarks: 46,
    totalMarks: 50,
    percentage: 92,
    submittedAt: '15 mins ago',
    needsReview: false,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  },
  {
    id: 'sub_2',
    studentName: 'Rohan Shinde',
    testTitle: 'UPSC Prelims GS-1 & Indian Polity All India Mock Test',
    scoreMarks: 40,
    totalMarks: 50,
    percentage: 80,
    submittedAt: '1 hour ago',
    needsReview: false,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  },
  {
    id: 'sub_3',
    studentName: 'Aditya Sharma',
    testTitle: 'UPSC Prelims GS-1 & Indian Polity All India Mock Test',
    scoreMarks: 46,
    totalMarks: 50,
    percentage: 92,
    submittedAt: '3 hours ago',
    needsReview: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  },
];


