import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Bell, TrendingUp, Clock, Award, AlertTriangle,
  Calendar, BookOpen, Target, Phone, Mail, Settings
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Guardian, Student, Notification } from '../../types';
import { ProgressBar } from '../common/ProgressBar';

export const GuardianDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const guardian = user as Guardian;
  const [children, setChildren] = useState<Student[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [selectedChild, setSelectedChild] = useState<string>('');

  useEffect(() => {
    loadGuardianData();
  }, []);

  const loadGuardianData = async () => {
    // Mock data - in production, fetch from API
    const mockChildren: Student[] = [
      {
        id: '1',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        role: 'student',
        grade: 10,
        school: 'Government High School',
        language: 'en',
        avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
        createdAt: new Date('2024-01-15'),
        isActive: true,
        guardianId: guardian.id,
        schoolId: 'school-1',
        coins: 2450,
        level: 8,
        badges: [],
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
      }
    ];

    const mockNotifications: Notification[] = [
      {
        id: '1',
        userId: guardian.id,
        type: 'attendance',
        title: 'Attendance Alert',
        message: 'Priya\'s attendance dropped to 88% this week',
        data: { studentId: '1', percentage: 88 },
        read: false,
        createdAt: new Date(),
        priority: 'high'
      },
      {
        id: '2',
        userId: guardian.id,
        type: 'achievement',
        title: 'New Achievement!',
        message: 'Priya earned the "Math Master" badge',
        data: { studentId: '1', badgeId: 'math-master' },
        read: false,
        createdAt: new Date(),
        priority: 'medium'
      }
    ];

    setChildren(mockChildren);
    setNotifications(mockNotifications);
    if (mockChildren.length > 0) {
      setSelectedChild(mockChildren[0].id);
    }
  };

  const selectedChildData = children.find(child => child.id === selectedChild);

  const getAttendanceStatus = (percentage: number) => {
    if (percentage >= 90) return { color: 'text-green-600', bg: 'bg-green-100', status: 'Excellent' };
    if (percentage >= 80) return { color: 'text-yellow-600', bg: 'bg-yellow-100', status: 'Good' };
    return { color: 'text-red-600', bg: 'bg-red-100', status: 'Needs Attention' };
  };

  const getPerformanceStatus = (level: number) => {
    if (level >= 8) return { color: 'text-green-600', bg: 'bg-green-100', status: 'Excellent' };
    if (level >= 5) return { color: 'text-blue-600', bg: 'bg-blue-100', status: 'Good' };
    return { color: 'text-orange-600', bg: 'bg-orange-100', status: 'Average' };
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-500 to-teal-600 rounded-3xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome, {guardian.name}! 👨‍👩‍👧‍👦
            </h1>
            <p className="text-green-100">
              Stay connected with your child's learning journey
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{children.length}</div>
            <div className="text-green-100">Children</div>
          </div>
        </div>
      </motion.div>

      {/* Child Selector */}
      {children.length > 1 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Child
          </label>
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(e.target.value)}
            className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {children.map(child => (
              <option key={child.id} value={child.id}>
                {child.name} - Grade {child.grade}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedChildData && (
        <>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: 'Attendance',
                value: `${selectedChildData.attendancePercentage}%`,
                icon: Calendar,
                ...getAttendanceStatus(selectedChildData.attendancePercentage)
              },
              {
                label: 'Performance',
                value: `Level ${selectedChildData.level}`,
                icon: TrendingUp,
                ...getPerformanceStatus(selectedChildData.level)
              },
              {
                label: 'Study Streak',
                value: `${selectedChildData.currentStreak} days`,
                icon: Target,
                color: 'text-orange-600',
                bg: 'bg-orange-100',
                status: 'Active'
              },
              {
                label: 'Coins Earned',
                value: selectedChildData.coins.toLocaleString(),
                icon: Award,
                color: 'text-yellow-600',
                bg: 'bg-yellow-100',
                status: 'Total'
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
                <p className={`text-xs font-medium ${stat.color}`}>{stat.status}</p>
              </motion.div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Performance Overview */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                {selectedChildData.name}'s Performance Overview
              </h2>

              {/* Subject Performance */}
              <div className="space-y-4 mb-6">
                <h3 className="font-medium text-gray-900">Subject Performance</h3>
                {[
                  { subject: 'Mathematics', score: 92, trend: 'up' },
                  { subject: 'Science', score: 88, trend: 'up' },
                  { subject: 'English', score: 85, trend: 'stable' },
                  { subject: 'Social Studies', score: 78, trend: 'down' }
                ].map((subject, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <BookOpen className="h-5 w-5 text-blue-500" />
                      <span className="font-medium text-gray-900">{subject.subject}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <ProgressBar progress={subject.score} className="w-24" size="sm" />
                      <span className="font-semibold text-gray-900 w-12">{subject.score}%</span>
                      <div className={`p-1 rounded ${
                        subject.trend === 'up' ? 'bg-green-100 text-green-600' :
                        subject.trend === 'down' ? 'bg-red-100 text-red-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        <TrendingUp className={`h-4 w-4 ${
                          subject.trend === 'down' ? 'rotate-180' : ''
                        }`} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Weekly Activity */}
              <div>
                <h3 className="font-medium text-gray-900 mb-4">This Week's Activity</h3>
                <div className="grid grid-cols-7 gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                    const isActive = index < 5; // Mock data
                    const studyTime = Math.floor(Math.random() * 120) + 30; // Mock study time
                    
                    return (
                      <div key={day} className="text-center">
                        <div className="text-xs text-gray-500 mb-2">{day}</div>
                        <div className={`h-16 rounded-lg flex items-center justify-center text-xs font-medium ${
                          isActive 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          {isActive ? `${studyTime}m` : '-'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Notifications */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>Recent Alerts</span>
                </h3>
                
                <div className="space-y-3">
                  {notifications.slice(0, 3).map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-3 rounded-xl border ${
                        notification.priority === 'high' 
                          ? 'bg-red-50 border-red-200' 
                          : notification.priority === 'medium'
                            ? 'bg-yellow-50 border-yellow-200'
                            : 'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {notification.priority === 'high' && (
                          <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">
                            {notification.title}
                          </p>
                          <p className="text-gray-600 text-xs mt-1">
                            {notification.message}
                          </p>
                          <p className="text-gray-400 text-xs mt-1">
                            {notification.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-4 py-2 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors text-sm font-medium">
                  View All Notifications
                </button>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  <button className="w-full p-3 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors text-left flex items-center space-x-3">
                    <Phone className="h-5 w-5" />
                    <span>Contact Teacher</span>
                  </button>
                  
                  <button className="w-full p-3 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-colors text-left flex items-center space-x-3">
                    <Calendar className="h-5 w-5" />
                    <span>View Schedule</span>
                  </button>
                  
                  <button className="w-full p-3 bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition-colors text-left flex items-center space-x-3">
                    <Award className="h-5 w-5" />
                    <span>Redeem Coins</span>
                  </button>
                  
                  <button className="w-full p-3 bg-gray-50 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors text-left flex items-center space-x-3">
                    <Settings className="h-5 w-5" />
                    <span>Settings</span>
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Emergency Contacts</h3>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Phone className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">School Office</p>
                      <p className="text-xs text-gray-600">+91-9876543210</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Mail className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Class Teacher</p>
                      <p className="text-xs text-gray-600">teacher@school.edu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};