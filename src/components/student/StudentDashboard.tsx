import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Target, Flame, Star, BookOpen, Users, Award, 
  Play, Heart, Share2, MessageCircle, Coins, Zap,
  TrendingUp, Calendar, Bell, Gift
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Student, ReelContent, Challenge, Achievement } from '../../types';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';
import { gamificationService } from '../../services/gamificationService';
import { ReelsViewer } from '../learning/ReelsViewer';
import { StressBusterGames } from '../games/StressBusterGames';
import { CareerGuidance } from '../career/CareerGuidance';
import { AchievementPopup } from '../common/AchievementPopup';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const student = user as Student;
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAchievement, setShowAchievement] = useState<Achievement | null>(null);
  const [recentReels, setRecentReels] = useState<ReelContent[]>([]);
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([]);

  useEffect(() => {
    // Load recent reels and challenges
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // Mock data - in production, fetch from API
    setRecentReels([
      {
        id: '1',
        title: 'Quadratic Equations Made Easy',
        description: 'Learn to solve quadratic equations in 60 seconds!',
        videoUrl: 'https://example.com/video1.mp4',
        thumbnail: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=300',
        duration: 58,
        subject: 'Mathematics',
        grade: 10,
        creatorId: 'teacher-1',
        creatorName: 'Dr. Rajesh Kumar',
        creatorAvatar: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=100',
        likes: 234,
        views: 1250,
        shares: 45,
        comments: [],
        tags: ['algebra', 'equations', 'math'],
        createdAt: new Date(),
        difficulty: 'medium',
        coins: 25
      }
    ]);

    setActiveChallenges([
      {
        id: '1',
        title: 'Math Marathon',
        description: 'Complete 10 math problems in 5 minutes',
        type: 'individual',
        subject: 'Mathematics',
        difficulty: 'medium',
        participants: ['1'],
        startDate: new Date(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        prizes: [
          { rank: 1, coins: 500, description: 'Gold Medal + 500 coins' },
          { rank: 2, coins: 300, description: 'Silver Medal + 300 coins' },
          { rank: 3, coins: 200, description: 'Bronze Medal + 200 coins' }
        ],
        isActive: true,
        rules: ['No calculator allowed', 'Time limit: 5 minutes', 'Must show working']
      }
    ]);
  };

  if (!student || student.role !== 'student') {
    return null;
  }

  // Ensure student has required properties with defaults
  const safeStudent = {
    ...student,
    coins: student.coins || 0,
    currentStreak: student.currentStreak || 0,
    longestStreak: student.longestStreak || 0,
    attendancePercentage: student.attendancePercentage || 0,
    badges: student.badges || []
  };

  const levelProgress = gamificationService.getNextLevelProgress(safeStudent.coins);
  const encouragements = gamificationService.generateEncouragement(safeStudent);

  const stats = [
    {
      label: 'Coins',
      value: safeStudent.coins.toLocaleString(),
      icon: Coins,
      color: 'bg-yellow-500',
      change: '+125 today',
      gradient: 'from-yellow-400 to-yellow-600'
    },
    {
      label: 'Level',
      value: levelProgress.current,
      icon: Trophy,
      color: 'bg-blue-500',
      change: `${levelProgress.progress}% to next`,
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      label: 'Streak',
      value: `${safeStudent.currentStreak}`,
      icon: Flame,
      color: 'bg-orange-500',
      change: `Best: ${safeStudent.longestStreak} days`,
      gradient: 'from-orange-400 to-orange-600'
    },
    {
      label: 'Attendance',
      value: `${safeStudent.attendancePercentage}%`,
      icon: Calendar,
      color: 'bg-green-500',
      change: 'This month',
      gradient: 'from-green-400 to-green-600'
    }
  ];

  const quickActions = [
    { icon: Play, label: 'Watch Reels', action: () => setActiveTab('reels'), color: 'bg-purple-500' },
    { icon: Target, label: 'Challenges', action: () => setActiveTab('challenges'), color: 'bg-red-500' },
    { icon: Heart, label: 'Stress Relief', action: () => setActiveTab('games'), color: 'bg-pink-500' },
    { icon: TrendingUp, label: 'Career Guide', action: () => setActiveTab('career'), color: 'bg-indigo-500' }
  ];

  const renderDashboardContent = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-3xl p-6 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-10 rounded-full -ml-12 -mb-12"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                Hey {safeStudent.name}! 🎉
              </h1>
              <div className="space-y-1">
                {encouragements.map((message, index) => (
                  <p key={index} className="text-purple-100">{message}</p>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">Level {levelProgress.current}</div>
              <ProgressBar 
                progress={levelProgress.progress} 
                className="mt-2 w-32"
                color="yellow"
              />
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-3 mt-6">
            {quickActions.map((action, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={action.action}
                className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 text-center hover:bg-opacity-30 transition-all"
              >
                <action.icon className="h-6 w-6 mx-auto mb-2" />
                <span className="text-xs font-medium">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full -mr-10 -mt-10`}></div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
                  <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">{stat.change}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <BookOpen className="h-5 w-5" />
              <span>Continue Learning</span>
            </h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>

          {/* Featured Reel */}
          {recentReels.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-200"
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img 
                    src={recentReels[0].thumbnail} 
                    alt={recentReels[0].title}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-8 w-8 text-white drop-shadow-lg" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{recentReels[0].title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{recentReels[0].description}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Heart className="h-3 w-3" />
                      <span>{recentReels[0].likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Coins className="h-3 w-3" />
                      <span>{recentReels[0].coins}</span>
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('reels')}
                  className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-colors"
                >
                  Watch Now
                </button>
              </div>
            </motion.div>
          )}

          {/* Active Challenges */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Active Challenges</span>
            </h3>
            
            {activeChallenges.map((challenge) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{challenge.title}</h4>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    {challenge.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>🏆 {challenge.prizes[0].coins} coins</span>
                    <span>⏰ 6 days left</span>
                  </div>
                  <button className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition-colors">
                    Join Challenge
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Badges */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Recent Badges</span>
            </h3>
            
            {safeStudent.badges.length > 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {safeStudent.badges.slice(0, 6).map((badge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge badge={badge} size="md" showDetails />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-sm">
                  Complete lessons to earn your first badge!
                </p>
              </div>
            )}
          </div>

          {/* Leaderboard Preview */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Class Leaderboard</span>
            </h3>
            
            <div className="space-y-3">
              {[
                { name: 'Arjun Patel', coins: 3200, rank: 1, avatar: '👨‍🎓' },
                { name: 'Priya Sharma', coins: 2450, rank: 2, avatar: '👩‍🎓', isMe: true },
                { name: 'Rahul Kumar', coins: 2100, rank: 3, avatar: '👨‍🎓' }
              ].map((student, index) => (
                <div 
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-xl ${
                    student.isMe ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                  }`}
                >
                  <div className="text-2xl">{student.avatar}</div>
                  <div className="flex-1">
                    <p className={`font-medium ${student.isMe ? 'text-blue-900' : 'text-gray-900'}`}>
                      {student.name} {student.isMe && '(You)'}
                    </p>
                    <p className="text-sm text-gray-500">{student.coins} coins</p>
                  </div>
                  <div className={`text-lg font-bold ${
                    student.rank === 1 ? 'text-yellow-500' :
                    student.rank === 2 ? 'text-gray-400' :
                    'text-orange-400'
                  }`}>
                    #{student.rank}
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 py-2 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors text-sm font-medium">
              View Full Leaderboard
            </button>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <span>Notifications</span>
            </h3>
            
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-xl border border-green-200">
                <p className="text-sm font-medium text-green-900">New Badge Earned! 🎉</p>
                <p className="text-xs text-green-700">You earned the "Math Master" badge</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm font-medium text-blue-900">Reminder 📚</p>
                <p className="text-xs text-blue-700">Physics quiz due tomorrow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
              { id: 'reels', label: 'Learning Reels', icon: Play },
              { id: 'challenges', label: 'Challenges', icon: Target },
              { id: 'games', label: 'Stress Relief', icon: Heart },
              { id: 'career', label: 'Career Guide', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4">
        {activeTab === 'dashboard' && renderDashboardContent()}
        {activeTab === 'reels' && <ReelsViewer />}
        {activeTab === 'challenges' && <div>Challenges Component</div>}
        {activeTab === 'games' && <StressBusterGames />}
        {activeTab === 'career' && <CareerGuidance />}
      </div>

      {/* Achievement Popup */}
      {showAchievement && (
        <AchievementPopup
          achievement={showAchievement}
          onClose={() => setShowAchievement(null)}
        />
      )}
    </div>
  );
};