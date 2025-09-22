import { User, Student, Teacher, Guardian, Admin } from '../types';

class AuthService {
  private currentUser: User | null = null;

  async login(email: string, password: string): Promise<User> {
    try {
      // Simulate API call
      await this.delay(1000);
      
      // Mock user data based on email
      let mockUser: User;
      
      if (email.includes('student')) {
        mockUser = {
          id: '1',
          name: 'Priya Sharma',
          email: email,
          phone: '+91-9876543210',
          role: 'student',
          grade: 10,
          school: 'Government High School',
          language: 'en',
          avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
          createdAt: new Date('2024-01-15'),
          isActive: true,
          guardianId: 'guardian-1',
          schoolId: 'school-1',
          coins: 2450,
          level: 8,
          badges: [
            {
              id: 'math-master',
              name: 'Math Master',
              description: 'Completed all Grade 10 Math lessons',
              icon: '🔢',
              rarity: 'epic',
              earnedAt: new Date(),
              category: 'subject',
              coinsReward: 100
            }
          ],
          completedLessons: ['lesson-1', 'lesson-2', 'lesson-3'],
          currentStreak: 7,
          longestStreak: 15,
          totalTimeSpent: 28800,
          attendancePercentage: 92,
          preferences: {
            notifications: true,
            audioNarration: true,
            difficulty: 'medium',
            favoriteSubjects: ['math', 'science'],
            studyReminders: true,
            parentalControls: false
          },
          careerInterests: ['engineering', 'medicine'],
          mentorFollowing: ['mentor-1', 'mentor-2'],
          achievements: []
        } as Student;
      } else if (email.includes('teacher')) {
        mockUser = {
          id: '2',
          name: 'Dr. Rajesh Kumar',
          email: email,
          phone: '+91-9876543211',
          role: 'teacher',
          language: 'en',
          avatar: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=150',
          createdAt: new Date('2023-08-01'),
          isActive: true,
          subjects: ['Mathematics', 'Physics'],
          classes: ['10A', '10B', '11A'],
          studentsCount: 85,
          followers: 234,
          rating: 4.8,
          specialization: ['Advanced Mathematics', 'Physics Olympiad']
        } as Teacher;
      } else if (email.includes('guardian')) {
        mockUser = {
          id: '3',
          name: 'Sunita Sharma',
          email: email,
          phone: '+91-9876543212',
          role: 'guardian',
          language: 'hi',
          avatar: 'https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&cs=tinysrgb&w=150',
          createdAt: new Date('2024-01-10'),
          isActive: true,
          children: ['1'],
          notificationPreferences: {
            attendance: true,
            performance: true,
            achievements: true,
            sms: true,
            email: true,
            push: true
          }
        } as Guardian;
      } else {
        mockUser = {
          id: '4',
          name: 'Admin User',
          email: email,
          phone: '+91-9876543213',
          role: 'admin',
          language: 'en',
          avatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150',
          createdAt: new Date('2023-01-01'),
          isActive: true,
          permissions: ['all'],
          region: 'Karnataka'
        } as Admin;
      }

      this.currentUser = mockUser;
      localStorage.setItem('currentUser', JSON.stringify(mockUser));
      return mockUser;
    } catch (error) {
      throw new Error('Login failed');
    }
  }

  async register(userData: Partial<User>, password: string): Promise<User> {
    try {
      await this.delay(1000);
      
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone,
        role: userData.role || 'student',
        grade: userData.grade,
        school: userData.school,
        language: userData.language || 'en',
        avatar: userData.avatar,
        createdAt: new Date(),
        isActive: true
      };

      this.currentUser = newUser;
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      return newUser;
    } catch (error) {
      throw new Error('Registration failed');
    }
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  async getCurrentUser(): Promise<User | null> {
    if (this.currentUser) {
      return this.currentUser;
    }

    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
      return this.currentUser;
    }

    return null;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const authService = new AuthService();