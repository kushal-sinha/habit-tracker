export interface Habit {
  id: string;
  title: string;
  completed: boolean;
  streak: number;
}

export interface UserStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  currentStreak: number;
  bestStreak: number;
}
