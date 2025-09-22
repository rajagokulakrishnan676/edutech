import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, BookOpen, TrendingUp, AlertTriangle, MapPin,
  BarChart3, PieChart, Activity, Settings, Shield,
  Award, Coins, Calendar, Download
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Admin, Analytics, ViolationReport } from '../../types';
import { ProgressBar } from '../common/ProgressBar';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const admin = user as Admin;
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    // Mock analytics data
    const mockAnalytics: Analytics = {
      totalStudents: 15420,
      activeToday: 8934,
      averageTimeSpent: 145, // minutes
      completionRate: 78.5,
      attendanceRate: 89.2,
      topPerformers: [
        {
          userId: '1',
          userName: 'Priya Sharma',
          avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=50',
          coins: 3200,
          level: 12,
          rank: 1,
          streak: 25,
          grade: 10
        }
      ],
      subjectPerformance: [
        {
          subject: 'Mathematics',
          averageScore: 82.5,
          completionRate: 89.2,
          timeSpent: 45,
          strugglingTopics: ['Calculus', 'Trigonometry'],
          topPerformers: ['Student A', 'Student B']
        },
        {
          subject: 'Science',
          averageScore: 78.9,
          completionRate: 85.6,
          timeSpent: 38,
          strugglingTopics: ['Physics', 'Chemistry'],
          topPerformers: ['Student C', 'Student D']
        }
      ],
      engagementTrends: [
        {
          date: '2024-01-01',
          activeUsers: 8500,
          lessonsCompleted: 1250,
          averageSessionTime: 42,
          coinsEarned: 15600,
          badgesAwarded: 234
        }
      ],
      violationReports: [
        {
          date: '2024-01-01',
          totalViolations: 45,
          violationTypes: {
            'tab-switch': 20,
            'multiple-faces': 15,
            'no-face': 10
          },
          flaggedStudents: 35,
          terminatedExams: 8
        }
      ],
      careerInterests: [
        {
          category: 'Engineering',
          studentCount: 4500,
          averageGrade: 8.5,
          topSubjects: ['Mathematics', 'Physics']
        },
        {
          category: 'Medicine',
          studentCount: 3200,
          averageGrade: 9.1,
          topSubjects: ['Biology', 'Chemistry']
        }
      ]
    };

    setAnalytics(mockAnalytics);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Students',
            value: analytics?.totalStudents.toLocaleString() || '0',
            icon: Users,
            color: 'bg-blue-500',
            change: '+12% this month'
          },
          {
            label: 'Active Today',
            value: analytics?.activeToday.toLocaleString() || '0',
            icon: Activity,
            color: 'bg-green-500',
            change: `${((analytics?.activeToday || 0) / (analytics?.totalStudents || 1) * 100).toFixed(1)}% engagement`
          },
          {
            label: 'Avg. Session Time',
            value: `${analytics?.averageTimeSpent || 0}m`,
            icon: BarChart3,
            color: 'bg-purple-500',
            change: '+8% vs last week'
          },
          {
            label: 'Completion Rate',
            value: `${analytics?.completionRate || 0}%`,
            icon: TrendingUp,
            color: 'bg-orange-500',
            change: '+3.2% improvement'
          }
        ].map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className={`p-3 rounded-xl ${metric.color} bg-opacity-10`}>
                <metric.icon className={`h-6 w-6 ${metric.color.replace('bg-', 'text-')}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{metric.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts and Analytics */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Subject Performance */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h3>
          <div className="space-y-4">
            {analytics?.subjectPerformance.map((subject, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{subject.subject}</span>
                  <span className="text-sm text-gray-600">{subject.averageScore}%</span>
                </div>
                <ProgressBar progress={subject.averageScore} />
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{subject.completionRate}% completion</span>
                  <span>{subject.timeSpent}m avg time</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Interests */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Interests</h3>
          <div className="space-y-4">
            {analytics?.careerInterests.map((career, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">{career.category}</p>
                  <p className="text-sm text-gray-600">
                    {career.studentCount} students • Avg Grade: {career.averageGrade}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Top Subjects:</div>
                  <div className="text-xs text-gray-600">
                    {career.topSubjects.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Shield className="h-5 w-5" />
          <span>Proctoring Violations</span>
        </h3>
        
        {analytics?.violationReports.map((report, index) => (
          <div key={index} className="space-y-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-red-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-red-600">{report.totalViolations}</div>
                <div className="text-sm text-red-700">Total Violations</div>
              </div>
              <div className="bg-orange-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-orange-600">{report.flaggedStudents}</div>
                <div className="text-sm text-orange-700">Flagged Students</div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-yellow-600">{report.terminatedExams}</div>
                <div className="text-sm text-yellow-700">Terminated Exams</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {((report.totalViolations / (analytics?.totalStudents || 1)) * 100).toFixed(2)}%
                </div>
                <div className="text-sm text-blue-700">Violation Rate</div>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-3">Violation Types</h4>
              <div className="space-y-2">
                {Object.entries(report.violationTypes).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between">
                    <span className="text-gray-700 capitalize">{type.replace('-', ' ')}</span>
                    <div className="flex items-center space-x-2">
                      <ProgressBar 
                        progress={(count / report.totalViolations) * 100} 
                        className="w-24" 
                        size="sm" 
                        color="red"
                      />
                      <span className="text-sm font-medium text-gray-900 w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Generate Reports</h3>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export All</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Student Performance Report', description: 'Detailed analysis of student progress', icon: TrendingUp },
            { name: 'Attendance Report', description: 'Attendance patterns and trends', icon: Calendar },
            { name: 'Violation Report', description: 'Security and proctoring violations', icon: Shield },
            { name: 'Engagement Report', description: 'User engagement and activity metrics', icon: Activity },
            { name: 'Financial Report', description: 'Coins, rewards, and transactions', icon: Coins },
            { name: 'Regional Analysis', description: 'Performance by geographic region', icon: MapPin }
          ].map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <report.icon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{report.name}</h4>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{report.description}</p>
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                Generate Report
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Admin Dashboard - {admin.region}
            </h1>
            <p className="text-indigo-100">
              System overview and analytics for educational platform
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{analytics.totalStudents.toLocaleString()}</div>
            <div className="text-indigo-100">Total Students</div>
          </div>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl p-1 shadow-sm border border-gray-100">
        <div className="flex space-x-1">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'security', label: 'Security', icon: Shield },
            { id: 'reports', label: 'Reports', icon: Download }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'security' && renderSecurity()}
      {activeTab === 'reports' && renderReports()}
    </div>
  );
};