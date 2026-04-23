import type { Badge, UserProgress } from '@/types'

export const BADGES: Badge[] = [
  {
    id: 'first_lesson',
    name: 'First Step',
    nameJp: 'はじめの一歩',
    description: '初めてのレッスンを完了！',
    icon: '🌱',
    condition: (p: UserProgress) => p.completedLessons >= 1,
    xpReward: 20,
  },
  {
    id: 'streak_3',
    name: '3-Day Streak',
    nameJp: '3日連続',
    description: '3日連続でログイン！',
    icon: '🔥',
    condition: (p: UserProgress) => p.streak >= 3,
    xpReward: 30,
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    nameJp: 'ウィーク戦士',
    description: '7日連続で学習継続！',
    icon: '⚡',
    condition: (p: UserProgress) => p.streak >= 7,
    xpReward: 100,
  },
  {
    id: 'streak_30',
    name: 'Month Master',
    nameJp: '月間マスター',
    description: '30日連続！伝説的な継続力！',
    icon: '👑',
    condition: (p: UserProgress) => p.streak >= 30,
    xpReward: 500,
  },
  {
    id: 'xp_100',
    name: 'XP Collector',
    nameJp: 'XP収集家',
    description: '累計100XP達成！',
    icon: '💫',
    condition: (p: UserProgress) => p.xp >= 100,
    xpReward: 10,
  },
  {
    id: 'xp_500',
    name: 'XP Hunter',
    nameJp: 'XPハンター',
    description: '累計500XP達成！',
    icon: '⭐',
    condition: (p: UserProgress) => p.xp >= 500,
    xpReward: 50,
  },
  {
    id: 'xp_1000',
    name: 'XP Legend',
    nameJp: 'XP伝説',
    description: '累計1000XP達成！',
    icon: '🌟',
    condition: (p: UserProgress) => p.xp >= 1000,
    xpReward: 100,
  },
  {
    id: 'perfect_lesson',
    name: 'Flawless',
    nameJp: '完璧',
    description: 'レッスンで全問正解！',
    icon: '💎',
    condition: (p: UserProgress) =>
      p.lessonHistory.some((l) => l.correct === l.total && l.total >= 5),
    xpReward: 50,
  },
  {
    id: 'lessons_5',
    name: 'Dedicated',
    nameJp: '継続する者',
    description: '5回レッスンを完了！',
    icon: '📚',
    condition: (p: UserProgress) => p.completedLessons >= 5,
    xpReward: 30,
  },
  {
    id: 'lessons_10',
    name: 'Scholar',
    nameJp: '学者',
    description: '10回レッスンを完了！',
    icon: '🎓',
    condition: (p: UserProgress) => p.completedLessons >= 10,
    xpReward: 80,
  },
  {
    id: 'accuracy_90',
    name: 'Sharp Mind',
    nameJp: '切れ者',
    description: '正答率90%以上を維持！',
    icon: '🧠',
    condition: (p: UserProgress) =>
      p.totalAnswered >= 20 &&
      p.totalCorrect / p.totalAnswered >= 0.9,
    xpReward: 60,
  },
  {
    id: 'unlock_stella',
    name: 'Star Gazer',
    nameJp: '星を見る者',
    description: 'ステラを解放した！',
    icon: '✨',
    condition: (p: UserProgress) => p.unlockedCharacters.includes('stella'),
    xpReward: 0,
  },
]

export const checkNewBadges = (progress: UserProgress): Badge[] => {
  return BADGES.filter(
    (b) => !progress.badges.includes(b.id) && b.condition(progress)
  )
}
