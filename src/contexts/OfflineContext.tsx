import React, { createContext, useContext, useEffect, useState } from 'react';
import { offlineService } from '../services/offlineService';

interface OfflineContextType {
  isOnline: boolean;
  isOfflineReady: boolean;
  syncPending: boolean;
  syncData: () => Promise<void>;
  cacheLesson: (lessonId: string) => Promise<void>;
  getCachedLessons: () => Promise<string[]>;
}

const OfflineContext = createContext<OfflineContextType | undefined>(undefined);

export const useOffline = () => {
  const context = useContext(OfflineContext);
  if (context === undefined) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
};

export const OfflineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isOfflineReady, setIsOfflineReady] = useState(false);
  const [syncPending, setSyncPending] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncData();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initialize offline capabilities
    initializeOffline();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const initializeOffline = async () => {
    try {
      await offlineService.initialize();
      setIsOfflineReady(true);
      
      // Check for pending sync data
      const hasPendingData = await offlineService.hasPendingSyncData();
      setSyncPending(hasPendingData);
    } catch (error) {
      console.error('Offline initialization failed:', error);
    }
  };

  const syncData = async () => {
    if (!isOnline) return;
    
    try {
      setSyncPending(true);
      await offlineService.syncPendingData();
      setSyncPending(false);
    } catch (error) {
      console.error('Data sync failed:', error);
      setSyncPending(false);
    }
  };

  const cacheLesson = async (lessonId: string) => {
    try {
      await offlineService.cacheLesson(lessonId);
    } catch (error) {
      console.error('Lesson caching failed:', error);
    }
  };

  const getCachedLessons = async () => {
    try {
      return await offlineService.getCachedLessons();
    } catch (error) {
      console.error('Failed to get cached lessons:', error);
      return [];
    }
  };

  const value = {
    isOnline,
    isOfflineReady,
    syncPending,
    syncData,
    cacheLesson,
    getCachedLessons,
  };

  return (
    <OfflineContext.Provider value={value}>
      {children}
    </OfflineContext.Provider>
  );
};