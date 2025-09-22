import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { OfflineProvider } from './contexts/OfflineContext';
import { useAuth } from './contexts/AuthContext';
import { LoginForm } from './components/auth/LoginForm';
import { StudentDashboard } from './components/student/StudentDashboard';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { GuardianDashboard } from './components/guardian/GuardianDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Header } from './components/common/Header';
import { Navigation } from './components/layout/Navigation';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { realtimeService } from './services/realtimeService';
import { aiProctoringService } from './services/aiProctoringService';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Initialize AI proctoring service
    aiProctoringService.initialize();

    // Connect to real-time service when user is authenticated
    // if (user) {
    //   realtimeService.connect(user.id);
    // }

    return () => {
      realtimeService.disconnect();
    };
  }, [user]);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!user) {
    return <LoginForm />;
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const getDashboardTitle = () => {
    switch (user.role) {
      case 'student': return 'Student Dashboard';
      case 'teacher': return 'Teacher Dashboard';
      case 'guardian': return 'Guardian Dashboard';
      case 'admin': return 'Admin Dashboard';
      default: return 'Dashboard';
    }
  };

  const renderDashboard = () => {
    switch (user.role) {
      case 'student':
        return <StudentDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'guardian':
        return <GuardianDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <div>Unknown user role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Navigation Sidebar */}
        <Navigation isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <div className="flex-1 md:ml-0">
          <Header 
            onMenuClick={toggleSidebar}
            title={getDashboardTitle()}
          />
          
          <main className="py-6">
            {renderDashboard()}
          </main>
        </div>
      </div>
      
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <OfflineProvider>
          <AppContent />
        </OfflineProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;