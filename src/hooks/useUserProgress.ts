'use client'
import { useState, useEffect, useCallback } from 'react'
import type { UserProgress, AnswerRecord, LessonResult } from '@/types'
import { getLevel, calcXPGain } from '@/utils/xp'
import { updateWeakItem } from '@/utils/review'
import { getLocalDateStr } from '@/utils/date'
import { BADGES, checkNewBadges } from '@/data/badges'
import { CHARACTERS } from '@/data/characters'

const STORAGE_KEY = 'lingostar_progress'
export const FREEZE_COST = 100

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  level: 1,
  streak: 0,
  lastStudyDate: '',
  completedLessons: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  weakItems: [],
  unlockedCharacters: ['luna', 'ryuu', 'hana', 'pika', 'atlas', 'mochi'],
  badges: [],
  favoriteCharacter: 'luna',
  totalStudyDays: 0,
  characterAffinity: {},
  lessonHistory: [],
  streakFreezes: 0,
  dailyGoal: 1,
}

function calcStreak(
  lastStudyDate: string,
  currentStreak: number,
  freezes: number
): { streak: number; freezeUsed: boolean } {
  if (!lastStudyDate) return { streak: 1, freezeUsed: false }
  const last = new Date(lastStudyDate + 'T00:00:00')
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  last.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return { streak: currentStreak, freezeUsed: false }
  if (diffDays === 1) return { streak: currentStreak + 1, freezeUsed: false }
  if (diffDays === 2 && freezes > 0) return { streak: currentStreak + 1, freezeUsed: true }
  return { streak: 1, freezeUsed: false }
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw) as UserProgress
        setProgress({ ...DEFAULT_PROGRESS, ...saved })
      }
    } catch {}
    setLoaded(true)
  }, [])

  const save = useCallback((next: UserProgress) => {
    setProgress(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }, [])

  const completeLesson = useCallback(
    (records: AnswerRecord[], characterBumps?: Record<string, number>) => {
      const correct = records.filter((r) => r.isCorrect).length
      const total = records.length
      const today = getLocalDateStr()

      let next = { ...progress }
      const oldLevel = next.level
      const oldUnlocked = [...next.unlockedCharacters]

      // Streak with freeze support
      const { streak: newStreak, freezeUsed } = calcStreak(
        next.lastStudyDate, next.streak, next.streakFreezes
      )
      next.streak = newStreak
      if (freezeUsed) next.streakFreezes = Math.max(0, next.streakFreezes - 1)

      const isNewDay = progress.lastStudyDate !== today
      next.lastStudyDate = today
      next.totalStudyDays += isNewDay ? 1 : 0

      const xpGained = calcXPGain(correct, total, newStreak)
      next.xp += xpGained
      next.level = getLevel(next.xp)
      next.totalCorrect += correct
      next.totalAnswered += total
      next.completedLessons += 1

      // Detect mastered items BEFORE updating weakItems
      const masteredItems: string[] = []
      for (const r of records) {
        if (r.isCorrect) {
          const existing = progress.weakItems.find((w) => w.questionId === r.questionId)
          if (existing && existing.wrongCount <= 1) {
            masteredItems.push(r.questionId)
          }
        }
      }

      for (const r of records) {
        next.weakItems = updateWeakItem(next.weakItems, r.questionId, r.isCorrect)
      }

      const result: LessonResult = {
        date: today,
        correct,
        total,
        xpGained,
        questionIds: records.map((r) => r.questionId),
      }
      next.lessonHistory = [result, ...next.lessonHistory].slice(0, 30)

      // Character affinity
      if (characterBumps) {
        const affinity = { ...next.characterAffinity }
        for (const [charId, count] of Object.entries(characterBumps)) {
          affinity[charId] = (affinity[charId] ?? 0) + count
        }
        next.characterAffinity = affinity
      }

      // Character unlocks
      for (const char of CHARACTERS) {
        if (!next.unlockedCharacters.includes(char.id) && next.xp >= char.unlockXP) {
          next.unlockedCharacters = [...next.unlockedCharacters, char.id]
        }
      }
      if (next.streak >= 7 && !next.unlockedCharacters.includes('stella')) {
        next.unlockedCharacters = [...next.unlockedCharacters, 'stella']
      }

      const newUnlockedChars = next.unlockedCharacters.filter((id) => !oldUnlocked.includes(id))

      // Badges
      const newBadges = checkNewBadges(next)
      if (newBadges.length > 0) {
        next.badges = [...next.badges, ...newBadges.map((b) => b.id)]
        const bonusXP = newBadges.reduce((sum, b) => sum + b.xpReward, 0)
        next.xp += bonusXP
        next.level = getLevel(next.xp)
      }

      const leveledUp = next.level > oldLevel
      const newLevel = next.level

      save(next)
      return {
        xpGained, newStreak, correct, total, newBadges,
        masteredItems, freezeUsed, leveledUp, newLevel, newUnlockedChars,
      }
    },
    [progress, save]
  )

  const setFavoriteCharacter = useCallback(
    (id: string) => save({ ...progress, favoriteCharacter: id }),
    [progress, save]
  )

  const buyStreakFreeze = useCallback(() => {
    if (progress.xp < FREEZE_COST) return false
    save({ ...progress, xp: progress.xp - FREEZE_COST, streakFreezes: progress.streakFreezes + 1 })
    return true
  }, [progress, save])

  const setDailyGoal = useCallback(
    (goal: number) => save({ ...progress, dailyGoal: goal }),
    [progress, save]
  )

  const resetProgress = useCallback(() => {
    save({ ...DEFAULT_PROGRESS })
  }, [save])

  return {
    progress,
    loaded,
    completeLesson,
    setFavoriteCharacter,
    buyStreakFreeze,
    setDailyGoal,
    resetProgress,
    FREEZE_COST,
  }
}
