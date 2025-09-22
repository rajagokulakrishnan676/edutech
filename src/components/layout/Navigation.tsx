import React from 'react';
import { Home, BookOpen, Trophy, Users, Settings, BarChart3, PlusCircle, Target } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const studentItems = [
    { icon: Home, label: t('dashboard.welcome'), href: '/dashboard', active: true },
    { icon: BookOpen, label: 'Lessons', href: '/lessons' },
    { icon: Target, label: 'Challenges', href: '/challenges' },
    { icon: Trophy, label: t('dashboard.leaderboard'), href: '/leaderboard' },
    { icon: Users, label: 'Community', href: '/community' },
    { icon: Settings, label: 'Settings', href: '/settings' }
  ];

  const teacherItems = [
    { icon: Home, label: t('teacher.dashboard'), href: '/dashboard', active: true },
    { icon: Users, label: t('teacher.students'), href: '/students' },
    { icon: BarChart3, label: t('teacher.analytics'), href: '/analytics' },
    { icon: PlusCircle, label: t('teacher.createContent'), href: '/create' },
    { icon: BookOpen, label: 'Lessons', href: '/lessons' },
    { icon: Settings, label: 'Settings', href: '/settings' }
  ];

  const navigationItems = user?.role === 'teacher' ? teacherItems : studentItems;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 z-50 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:z-auto
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">SQ</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900">STEM Quest</h1>
                <p className="text-xs text-gray-500 capitalize">
                  {t(`auth.${user?.role}`)} Portal
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navigationItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className={`
                      flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                      ${item.active 
                        ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                        : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                    onClick={onClose}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* User Info */}
          {user && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user.role === 'student' ? `Grade ${user.grade}` : 'Teacher'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};