// XP thresholds per level (index = level - 1)
const LEVEL_THRESHOLDS = [
  0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700, 3300,
  4000, 4800, 5700, 6700, 7800, 9000, 10300, 11700, 13200,
]

export const getLevel = (xp: number): number => {
  let level = 1
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1
  }
  return Math.min(level, LEVEL_THRESHOLDS.length)
}

export const getXPForLevel = (level: number): number =>
  LEVEL_THRESHOLDS[Math.max(0, level - 1)] ?? 0

export const getXPForNextLevel = (level: number): number =>
  LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]

export const getLevelProgress = (xp: number): number => {
  const level = getLevel(xp)
  const current = getXPForLevel(level)
  const next = getXPForNextLevel(level)
  if (next === current) return 100
  return Math.min(100, Math.round(((xp - current) / (next - current)) * 100))
}

export const calcXPGain = (
  correct: number,
  total: number,
  streak: number
): number => {
  const base = correct * 10
  const accuracy = correct / total
  const accuracyBonus = accuracy === 1 ? 20 : accuracy >= 0.8 ? 10 : 0
  const streakBonus = Math.min(streak * 2, 20)
  return base + accuracyBonus + streakBonus
}

export const updateStreak = (
  lastStudyDate: string,
  currentStreak: number
): number => {
  if (!lastStudyDate) return 1
  const last = new Date(lastStudyDate)
  const now = new Date()
  const diffDays = Math.floor(
    (now.setHours(0, 0, 0, 0) - last.setHours(0, 0, 0, 0)) /
      (1000 * 60 * 60 * 24)
  )
  if (diffDays === 0) return currentStreak       // same day
  if (diffDays === 1) return currentStreak + 1   // consecutive
  return 1                                        // reset
}
