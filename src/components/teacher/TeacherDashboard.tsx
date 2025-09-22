import React from 'react';
import { Users, BookOpen, TrendingUp, Award, Clock, Target, BarChart3, PlusCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Teacher } from '../../types';
import { ProgressBar } from '../common/ProgressBar';

export const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const teacher = user as Teacher;

  if (!teacher || teacher.role !== 'teacher') {
    return null;
  }

  const stats = [
    {
      label: t('teacher.students'),
      value: '24',
      icon: Users,
      color: 'bg-blue-500',
      change: '+2 this week'
    },
    {
      label: 'Active Today',
      value: '18',
      icon: Clock,
      color: 'bg-green-500',
      change: '75% engagement'
    },
    {
      label: 'Lessons Created',
      value: '12',
      icon: BookOpen,
      color: 'bg-purple-500',
      change: '+1 this week'
    },
    {
      label: 'Avg. Score',
      value: '85%',
      icon: TrendingUp,
      color: 'bg-yellow-500',
      change: '+5% this month'
    }
  ];

  const recentActivity = [
    {
      id: '1',
      student: 'Priya Sharma',
      action: 'Completed Algebra Basics',
      score: 92,
      timeAgo: '2 hours ago',
      subject: 'Math'
    },
    {
      id: '2',
      student: 'Arjun Patel', 
      action: 'Started Force & Motion',
      score: null,
      timeAgo: '4 hours ago',
      subject: 'Physics'
    },
    {
      id: '3',
      student: 'Meera Singh',
      action: 'Earned Programming Badge',
      score: null,
      timeAgo: '1 day ago',
      subject: 'Technology'
    }
  ];

  const classPerformance = [
    { subject: 'Mathematics', average: 88, students: 24, trending: 'up' },
    { subject: 'Science', average: 82, students: 24, trending: 'up' },
    { subject: 'Technology', average: 79, students: 20, trending: 'down' },
    { subject: 'Engineering', average: 85, students: 18, trending: 'up' }
  ];

  const strugglingStudents = [
    { name: 'Rahul Kumar', subject: 'Mathematics', score: 65, lessons: 3 },
    { name: 'Anita Devi', subject: 'Science', score: 58, lessons: 2 },
    { name: 'Vikram Rao', subject: 'Technology', score: 62, lessons: 4 }
  ];

  return (
    <div className="space-y-6 p-4 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome back, {teacher.name}! 👨‍🏫
            </h1>
            <p className="text-green-100">
              Your students are making great progress. Here's what's happening in your classroom today.
            </p>
          </div>
          <div className="text-right">
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <PlusCircle className="h-5 w-5" />
              <span>{t('teacher.createContent')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Class Performance */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {t('teacher.classOverview')}
            </h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View Details
            </button>
          </div>

          <div className="space-y-4">
            {classPerformance.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{subject.subject}</h3>
                    <p className="text-sm text-gray-500">{subject.students} students active</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{subject.average}%</div>
                    <div className="text-xs text-gray-500">class average</div>
                  </div>
                  <div className={`p-1 rounded ${
                    subject.trending === 'up' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    <TrendingUp className={`h-4 w-4 ${
                      subject.trending === 'down' ? 'rotate-180' : ''
                    }`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Student Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs text-white font-semibold">
                      {activity.student.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.student}</p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {activity.score && (
                      <div className="font-semibold text-green-600">{activity.score}%</div>
                    )}
                    <div className="text-xs text-gray-500">{activity.timeAgo}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Students Needing Help */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Target className="h-5 w-5 text-red-500" />
              <span>Students Needing Help</span>
            </h3>
            
            <div className="space-y-3">
              {strugglingStudents.map((student, index) => (
                <div key={index} className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{student.name}</h4>
                    <span className="text-sm text-red-600 font-semibold">{student.score}%</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    Struggling with {student.subject}
                  </p>
                  <ProgressBar progress={student.score} color="red" size="sm" />
                  <button className="mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium">
                    Send Help Resources
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button className="w-full p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-left flex items-center space-x-3">
                <PlusCircle className="h-5 w-5" />
                <span>Create New Lesson</span>
              </button>
              
              <button className="w-full p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-left flex items-center space-x-3">
                <BarChart3 className="h-5 w-5" />
                <span>View Analytics</span>
              </button>
              
              <button className="w-full p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-left flex items-center space-x-3">
                <Award className="h-5 w-5" />
                <span>Manage Badges</span>
              </button>
              
              <button className="w-full p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors text-left flex items-center space-x-3">
                <Users className="h-5 w-5" />
                <span>Student Groups</span>
              </button>
            </div>
          </div>

          {/* Weekly Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">This Week</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Lessons Completed</span>
                <span className="font-semibold text-green-600">47</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Avg. Study Time</span>
                <span className="font-semibold">2.5 hrs</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Badges Earned</span>
                <span className="font-semibold text-yellow-600">12</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Class Engagement</span>
                <span className="font-semibold text-blue-600">89%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};