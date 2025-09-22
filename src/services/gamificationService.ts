import { Badge, Student, LeaderboardEntry } from '../types';

class GamificationService {
  private readonly POINTS_PER_LESSON = 100;
  private readonly POINTS_PER_QUIZ = 50;
  private readonly POINTS_PER_STREAK_DAY = 10;

  calculatePoints(action: 'lesson' | 'quiz' | 'streak', data?: any): number {
    switch (action) {
      case 'lesson':
        return this.POINTS_PER_LESSON;
      case 'quiz':
        const accuracy = data?.accuracy || 0;
        return Math.round(this.POINTS_PER_QUIZ * (accuracy / 100));
      case 'streak':
        return this.POINTS_PER_STREAK_DAY * (data?.streakDays || 1);
      default:
        return 0;
    }
  }

  calculateLevel(totalPoints: number): number {
    // Every 500 points = 1 level
    return Math.floor(totalPoints / 500) + 1;
  }

  checkForNewBadges(student: Student, action: string, data?: any): Badge[] {
    const newBadges: Badge[] = [];
    const now = new Date();

    // First lesson badge
    if (action === 'lesson' && student.completedLessons.length === 1) {
      newBadges.push({
        id: 'first-lesson',
        name: 'First Steps',
        description: 'Completed your first lesson!',
        icon: '🌟',
        rarity: 'common',
        earnedAt: now,
        category: 'achievement'
      });
    }

    // Streak badges
    if (action === 'streak' && student.currentStreak === 7) {
      newBadges.push({
        id: 'week-streak',
        name: 'Week Warrior',
        description: '7 day learning streak!',
        icon: '🔥',
        rarity: 'rare',
        earnedAt: now,
        category: 'streak'
      });
    }

    // Points milestone badges
    if (action === 'points') {
      if (student.points >= 1000 && !student.badges.find(b => b.id === 'thousand-points')) {
        newBadges.push({
          id: 'thousand-points',
          name: 'Points Master',
          description: 'Earned 1000 points!',
          icon: '💎',
          rarity: 'epic',
          earnedAt: now,
          category: 'achievement'
        });
      }
    }

    // Subject mastery badges
    if (action === 'subject-mastery' && data?.subject) {
      newBadges.push({
        id: `${data.subject}-master`,
        name: `${data.subject.charAt(0).toUpperCase() + data.subject.slice(1)} Master`,
        description: `Mastered all ${data.subject} lessons in your grade!`,
        icon: this.getSubjectIcon(data.subject),
        rarity: 'epic',
        earnedAt: now,
        category: 'subject'
      });
    }

    return newBadges;
  }

  generateLeaderboard(students: Student[]): LeaderboardEntry[] {
    return students
      .map((student, index) => ({
        userId: student.id,
        userName: student.name,
        avatar: student.avatar,
        points: student.points,
        level: this.calculateLevel(student.points),
        rank: index + 1,
        badge: student.badges.find(b => b.rarity === 'legendary') || 
               student.badges.find(b => b.rarity === 'epic')
      }))
      .sort((a, b) => b.points - a.points)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));
  }

  private getSubjectIcon(subject: string): string {
    const icons: Record<string, string> = {
      math: '🔢',
      science: '🔬',
      technology: '💻',
      engineering: '⚙️'
    };
    return icons[subject] || '📚';
  }

  getNextLevelProgress(points: number): { current: number; next: number; progress: number } {
    const currentLevel = this.calculateLevel(points);
    const pointsForCurrentLevel = (currentLevel - 1) * 500;
    const pointsForNextLevel = currentLevel * 500;
    const progressPoints = points - pointsForCurrentLevel;
    const totalPointsNeeded = pointsForNextLevel - pointsForCurrentLevel;
    
    return {
      current: currentLevel,
      next: currentLevel + 1,
      progress: Math.round((progressPoints / totalPointsNeeded) * 100)
    };
  }

  generateEncouragement(student: Student): string[] {
    const encouragements = [
      `🌟 You're doing great, ${student.name}!`,
      `🚀 Level ${this.calculateLevel(student.points)} achieved!`,
      `🔥 ${student.currentStreak} day streak - keep it up!`,
      `🎯 Only ${500 - (student.points % 500)} points to next level!`,
      `🏆 You've completed ${student.completedLessons.length} lessons!`
    ];

    return encouragements.slice(0, 2);
  }
}

export const gamificationService = new GamificationService();