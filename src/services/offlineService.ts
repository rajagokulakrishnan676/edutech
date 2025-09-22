import { Lesson, Progress } from '../types';

class OfflineService {
  private db: IDBDatabase | null = null;
  private readonly DB_NAME = 'STEMQuestDB';
  private readonly DB_VERSION = 1;

  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create object stores
        if (!db.objectStoreNames.contains('lessons')) {
          db.createObjectStore('lessons', { keyPath: 'id' });
        }

        if (!db.objectStoreNames.contains('progress')) {
          const progressStore = db.createObjectStore('progress', { keyPath: 'id' });
          progressStore.createIndex('userId', 'userId', { unique: false });
          progressStore.createIndex('lessonId', 'lessonId', { unique: false });
        }

        if (!db.objectStoreNames.contains('pendingSync')) {
          db.createObjectStore('pendingSync', { keyPath: 'id' });
        }

        if (!db.objectStoreNames.contains('cachedAssets')) {
          db.createObjectStore('cachedAssets', { keyPath: 'url' });
        }
      };
    });
  }

  async cacheLesson(lessonId: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    try {
      // In a real app, fetch lesson from API
      const lesson = await this.fetchLessonFromAPI(lessonId);
      
      const transaction = this.db.transaction(['lessons'], 'readwrite');
      const store = transaction.objectStore('lessons');
      await store.put(lesson);
    } catch (error) {
      console.error('Failed to cache lesson:', error);
      throw error;
    }
  }

  async getCachedLesson(lessonId: string): Promise<Lesson | null> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['lessons'], 'readonly');
      const store = transaction.objectStore('lessons');
      const request = store.get(lessonId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result || null);
    });
  }

  async getCachedLessons(): Promise<string[]> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['lessons'], 'readonly');
      const store = transaction.objectStore('lessons');
      const request = store.getAllKeys();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result as string[]);
    });
  }

  async saveProgressOffline(progress: Progress): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const transaction = this.db.transaction(['progress', 'pendingSync'], 'readwrite');
    
    // Save progress locally
    const progressStore = transaction.objectStore('progress');
    const progressId = `${progress.userId}_${progress.lessonId}`;
    await progressStore.put({ ...progress, id: progressId });

    // Queue for sync when online
    const syncStore = transaction.objectStore('pendingSync');
    await syncStore.put({
      id: Date.now().toString(),
      type: 'progress',
      data: progress,
      timestamp: new Date()
    });
  }

  async hasPendingSyncData(): Promise<boolean> {
    if (!this.db) return false;

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['pendingSync'], 'readonly');
      const store = transaction.objectStore('pendingSync');
      const request = store.count();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result > 0);
    });
  }

  async syncPendingData(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['pendingSync'], 'readwrite');
      const store = transaction.objectStore('pendingSync');
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = async () => {
        const pendingItems = request.result;
        
        for (const item of pendingItems) {
          try {
            await this.syncItem(item);
            await store.delete(item.id);
          } catch (error) {
            console.error('Failed to sync item:', item.id, error);
          }
        }
        
        resolve();
      };
    });
  }

  private async syncItem(item: any): Promise<void> {
    // Simulate API sync
    await this.delay(500);
    console.log('Synced item:', item.type, item.data);
  }

  private async fetchLessonFromAPI(lessonId: string): Promise<Lesson> {
    // Mock lesson data - in real app, this would fetch from API
    await this.delay(1000);
    
    return {
      id: lessonId,
      title: 'Introduction to Algebra',
      subject: 'math',
      grade: 8,
      difficulty: 'medium',
      description: 'Learn the basics of algebraic expressions and equations.',
      content: {
        introduction: [
          {
            type: 'text',
            content: 'Algebra is a branch of mathematics that uses symbols and letters to represent numbers and quantities in formulas and equations.'
          }
        ],
        activities: [
          {
            id: 'activity-1',
            type: 'game',
            title: 'Equation Balancer',
            description: 'Balance algebraic equations by moving terms',
            instructions: ['Drag terms to balance the equation', 'Keep both sides equal'],
            points: 50,
            data: { equations: ['x + 5 = 10', '2x - 3 = 7'] }
          }
        ],
        quiz: {
          id: 'quiz-1',
          questions: [
            {
              id: 'q1',
              type: 'multiple-choice',
              question: 'What is x if x + 5 = 10?',
              options: ['3', '5', '10', '15'],
              correctAnswer: '5',
              explanation: 'To solve x + 5 = 10, subtract 5 from both sides: x = 10 - 5 = 5',
              points: 10,
              difficulty: 'easy'
            }
          ],
          timeLimit: 300,
          passingScore: 70,
          attempts: 3
        },
        summary: [
          {
            type: 'text',
            content: 'Great job! You have learned the basics of algebraic expressions and how to solve simple equations.'
          }
        ]
      },
      estimatedTime: 1800,
      points: 100,
      prerequisites: [],
      isOfflineAvailable: true,
      language: 'en',
      createdBy: 'system',
      createdAt: new Date()
    };
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const offlineService = new OfflineService();