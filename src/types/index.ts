export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'student' | 'teacher' | 'guardian' | 'admin';
  grade?: number;
  school?: string;
  language: 'en' | 'hi' | 'te' | 'ta' | 'bn';
  avatar?: string;
  createdAt: Date;
  isActive: boolean;
}

export interface Student extends User {
  role: 'student';
  grade: number;
  guardianId: string;
  schoolId: string;
  coins: number;
  level: number;
  badges: Badge[];
  completedLessons: string[];
  currentStreak: number;
  longestStreak: number;
  totalTimeSpent: number;
  attendancePercentage: number;
  preferences: StudentPreferences;
  careerInterests: string[];
  mentorFollowing: string[];
  achievements: Achievement[];
}

export interface Teacher extends User {
  role: 'teacher';
  subjects: string[];
  classes: string[];
  studentsCount: number;
  followers: number;
  rating: number;
  specialization: string[];
}

export interface Guardian extends User {
  role: 'guardian';
  children: string[];
  notificationPreferences: NotificationPreferences;
}

export interface Admin extends User {
  role: 'admin';
  permissions: string[];
  region: string;
}

export interface StudentPreferences {
  notifications: boolean;
  audioNarration: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  favoriteSubjects: string[];
  studyReminders: boolean;
  parentalControls: boolean;
}

export interface NotificationPreferences {
  attendance: boolean;
  performance: boolean;
  achievements: boolean;
  sms: boolean;
  email: boolean;
  push: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earnedAt: Date;
  category: 'achievement' | 'streak' | 'subject' | 'collaboration' | 'attendance';
  coinsReward: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  shareCount: number;
  category: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: 'math' | 'science' | 'technology' | 'engineering' | 'english' | 'social';
  grade: number;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  content: LessonContent;
  estimatedTime: number;
  coins: number;
  prerequisites: string[];
  isOfflineAvailable: boolean;
  language: string;
  audioNarration?: string;
  createdBy: string;
  createdAt: Date;
  type: 'video' | 'interactive' | 'reel' | 'quiz' | 'game';
  thumbnail: string;
  views: number;
  likes: number;
}

export interface LessonContent {
  introduction: ContentBlock[];
  activities: Activity[];
  quiz: Quiz;
  summary: ContentBlock[];
  hints: string[];
}

export interface ContentBlock {
  type: 'text' | 'image' | 'video' | 'audio' | 'interactive' | 'reel';
  content: string;
  metadata?: Record<string, any>;
  duration?: number;
}

export interface Activity {
  id: string;
  type: 'game' | 'simulation' | 'puzzle' | 'experiment' | 'stress-buster';
  title: string;
  description: string;
  instructions: string[];
  coins: number;
  timeLimit?: number;
  data: Record<string, any>;
  unlockCondition?: string;
}

export interface Quiz {
  id: string;
  questions: Question[];
  timeLimit: number;
  passingScore: number;
  attempts: number;
  proctored: boolean;
  coins: number;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'fill-blank' | 'drag-drop' | 'interactive';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  hints: string[];
  coins: number;
  difficulty: 'easy' | 'medium' | 'hard';
  graphics?: string;
}

export interface Progress {
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
  timeSpent: number;
  attempts: number;
  hintsUsed: number;
  lastAccessed: Date;
  completedAt?: Date;
  coinsEarned: number;
}

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  avatar?: string;
  coins: number;
  level: number;
  rank: number;
  badge?: Badge;
  streak: number;
  grade: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: Date;
  status: 'present' | 'absent' | 'late';
  duration: number;
  autoTracked: boolean;
}

export interface ExamSession {
  id: string;
  studentId: string;
  examId: string;
  startTime: Date;
  endTime?: Date;
  proctorData: ProctoringData;
  violations: ProctoringViolation[];
  status: 'active' | 'completed' | 'flagged' | 'terminated';
}

export interface ProctoringData {
  faceDetections: FaceDetection[];
  tabSwitches: number;
  idleTime: number;
  suspiciousActivity: string[];
  screenshots: string[];
}

export interface FaceDetection {
  timestamp: Date;
  faceCount: number;
  confidence: number;
  emotions?: string[];
}

export interface ProctoringViolation {
  id: string;
  type: 'multiple-faces' | 'no-face' | 'tab-switch' | 'idle' | 'suspicious-movement';
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  description: string;
  evidence?: string;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  category: 'higher-studies' | 'government' | 'vocational' | 'entrepreneurship';
  requirements: string[];
  subjects: string[];
  exams: string[];
  averageSalary: string;
  growthRate: string;
  skills: string[];
  colleges?: string[];
  scholarships?: Scholarship[];
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  amount: string;
  eligibility: string[];
  deadline: Date;
  applicationLink: string;
  category: string;
}

export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  specialization: string[];
  experience: number;
  rating: number;
  followers: number;
  bio: string;
  availability: string[];
  pricePerSession?: number;
  verified: boolean;
}

export interface DiscussionThread {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  subject: string;
  grade: number;
  createdAt: Date;
  replies: Reply[];
  likes: number;
  views: number;
  tags: string[];
  solved: boolean;
}

export interface Reply {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
  likes: number;
  isAnswer: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'attendance' | 'achievement' | 'reminder' | 'violation' | 'career' | 'social';
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
}

export interface ReelContent {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: number;
  subject: string;
  grade: number;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  likes: number;
  views: number;
  shares: number;
  comments: Comment[];
  tags: string[];
  createdAt: Date;
  difficulty: 'easy' | 'medium' | 'hard';
  coins: number;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: Date;
  likes: number;
  replies: Comment[];
}

export interface StressBusterGame {
  id: string;
  name: string;
  description: string;
  type: 'puzzle' | 'memory' | 'reflex' | 'creativity' | 'breathing';
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
  unlockCondition: string;
  coins: number;
  thumbnail: string;
  instructions: string[];
}

export interface Analytics {
  totalStudents: number;
  activeToday: number;
  averageTimeSpent: number;
  completionRate: number;
  attendanceRate: number;
  topPerformers: LeaderboardEntry[];
  subjectPerformance: SubjectMetrics[];
  engagementTrends: EngagementData[];
  violationReports: ViolationReport[];
  careerInterests: CareerInterest[];
}

export interface SubjectMetrics {
  subject: string;
  averageScore: number;
  completionRate: number;
  timeSpent: number;
  strugglingTopics: string[];
  topPerformers: string[];
}

export interface EngagementData {
  date: string;
  activeUsers: number;
  lessonsCompleted: number;
  averageSessionTime: number;
  coinsEarned: number;
  badgesAwarded: number;
}

export interface ViolationReport {
  date: string;
  totalViolations: number;
  violationTypes: Record<string, number>;
  flaggedStudents: number;
  terminatedExams: number;
}

export interface CareerInterest {
  category: string;
  studentCount: number;
  averageGrade: number;
  topSubjects: string[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'individual' | 'team' | 'peer-battle';
  subject: string;
  difficulty: string;
  participants: string[];
  startDate: Date;
  endDate: Date;
  prizes: Prize[];
  isActive: boolean;
  rules: string[];
  maxParticipants?: number;
}

export interface Prize {
  rank: number;
  coins: number;
  badge?: Badge;
  physicalReward?: string;
  description: string;
}

export interface WeeklySeminar {
  id: string;
  title: string;
  description: string;
  speakerId: string;
  speakerName: string;
  speakerBio: string;
  scheduledAt: Date;
  duration: number;
  subject: string;
  targetGrades: number[];
  registeredStudents: string[];
  maxCapacity: number;
  meetingLink?: string;
  recordingUrl?: string;
  materials: string[];
}

export interface CoinTransaction {
  id: string;
  userId: string;
  type: 'earned' | 'spent' | 'bonus' | 'penalty';
  amount: number;
  reason: string;
  relatedId?: string;
  createdAt: Date;
  balance: number;
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  category: 'books' | 'stationery' | 'bags' | 'electronics' | 'vouchers';
  coinsCost: number;
  image: string;
  availability: number;
  deliveryTime: string;
  eligibleGrades: number[];
}

export interface RedemptionRequest {
  id: string;
  userId: string;
  itemId: string;
  quantity: number;
  totalCoins: number;
  status: 'pending' | 'approved' | 'shipped' | 'delivered' | 'cancelled';
  requestedAt: Date;
  deliveryAddress: string;
  trackingNumber?: string;
}