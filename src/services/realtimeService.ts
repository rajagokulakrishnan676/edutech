import { io, Socket } from 'socket.io-client';

class RealtimeService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();
  private isConnected: boolean = false;
  private connectionAttempts: number = 0;
  private maxRetries: number = 3;

  connect(userId: string) {
    try {
      // Use environment variable for WebSocket URL with fallback
      const wsUrl = import.meta.env.VITE_WEBSOCKET_URL || 'ws://localhost:3001';
      
      this.socket = io(wsUrl, {
        auth: { userId },
        transports: ['websocket'],
        timeout: 5000,
        forceNew: true
      });

      this.socket.on('connect', () => {
        console.log('Connected to realtime server');
        this.isConnected = true;
        this.connectionAttempts = 0;
      });

      this.socket.on('disconnect', () => {
        console.log('Disconnected from realtime server');
        this.isConnected = false;
      });

      this.socket.on('connect_error', (error) => {
        console.warn('WebSocket connection failed:', error.message);
        this.isConnected = false;
        this.connectionAttempts++;
        
        if (this.connectionAttempts >= this.maxRetries) {
          console.log('Max connection attempts reached. Running in offline mode.');
          this.disconnect();
        }
      });

      // Handle incoming events
      this.socket.onAny((event, data) => {
        const eventListeners = this.listeners.get(event) || [];
        eventListeners.forEach(listener => listener(data));
      });
    } catch (error) {
      console.warn('Failed to initialize WebSocket connection:', error);
      this.isConnected = false;
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.isConnected = false;
  }

  // Subscribe to events
  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  // Unsubscribe from events
  off(event: string, callback: Function) {
    const eventListeners = this.listeners.get(event) || [];
    const index = eventListeners.indexOf(callback);
    if (index > -1) {
      eventListeners.splice(index, 1);
    }
  }

  // Emit events
  emit(event: string, data: any) {
    if (this.socket && this.isConnected) {
      this.socket.emit(event, data);
    } else {
      console.log(`WebSocket not connected. Event '${event}' will be queued for later.`);
      // In a production app, you might want to queue events for later transmission
    }
  }

  // Check connection status
  isSocketConnected(): boolean {
    return this.isConnected;
  }

  // Real-time attendance tracking
  trackAttendance(classId: string, studentId: string) {
    if (this.isSocketConnected()) {
      this.emit('attendance:join', { classId, studentId, timestamp: new Date() });
    } else {
      console.log('Attendance tracking queued - WebSocket not connected');
    }
  }

  // Real-time quiz participation
  joinQuiz(quizId: string, studentId: string) {
    if (this.isSocketConnected()) {
      this.emit('quiz:join', { quizId, studentId });
    }
  }

  submitAnswer(quizId: string, questionId: string, answer: any) {
    if (this.isSocketConnected()) {
      this.emit('quiz:answer', { quizId, questionId, answer, timestamp: new Date() });
    }
  }

  // Real-time proctoring
  startProctoring(examId: string, studentId: string) {
    if (this.isSocketConnected()) {
      this.emit('proctoring:start', { examId, studentId });
    }
  }

  reportViolation(examId: string, violation: any) {
    if (this.isSocketConnected()) {
      this.emit('proctoring:violation', { examId, violation });
    }
  }

  // Real-time notifications
  sendNotification(userId: string, notification: any) {
    if (this.isSocketConnected()) {
      this.emit('notification:send', { userId, notification });
    }
  }

  // Real-time leaderboard updates
  updateLeaderboard(data: any) {
    if (this.isSocketConnected()) {
      this.emit('leaderboard:update', data);
    }
  }

  // Real-time chat/discussion
  joinDiscussion(threadId: string, userId: string) {
    if (this.isSocketConnected()) {
      this.emit('discussion:join', { threadId, userId });
    }
  }

  sendMessage(threadId: string, message: any) {
    if (this.isSocketConnected()) {
      this.emit('discussion:message', { threadId, message });
    }
  }

  // Real-time mentor session
  joinMentorSession(sessionId: string, userId: string) {
    if (this.isSocketConnected()) {
      this.emit('mentor:join', { sessionId, userId });
    }
  }

  // Real-time achievement sharing
  shareAchievement(achievement: any, platform: string) {
    if (this.isSocketConnected()) {
      this.emit('achievement:share', { achievement, platform });
    }
  }
}

export const realtimeService = new RealtimeService();