'use client'
import { useState, useEffect, useCallback } from 'react'
import type { UserProgress, AnswerRecord, LessonResult } from '@/types'
import { getLevel, calcXPGain, updateStreak } from '@/utils/xp'
import { updateWeakItem } from '@/utils/review'
import { BADGES, checkNewBadges } from '@/data/badges'
import { CHARACTERS } from '@/data/characters'

const STORAGE_KEY = 'lingostar_progress'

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
    (records: AnswerRecord[]) => {
      const correct = records.filter((r) => r.isCorrect).length
      const total = records.length
      const today = new Date().toISOString().split('T')[0]

      let next = { ...progress }
      const newStreak = updateStreak(next.lastStudyDate, next.streak)
      next.streak = newStreak
      next.lastStudyDate = today
      next.totalStudyDays += next.lastStudyDate !== today ? 1 : 0

      const xpGained = calcXPGain(correct, total, newStreak)
      next.xp += xpGained
      next.level = getLevel(next.xp)
      next.totalCorrect += correct
      next.totalAnswered += total
      next.completedLessons += 1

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

      // Update character affinity based on who appeared
      // The character that reacted during the lesson gains affinity
      const affinityBonus = correct > total * 0.8 ? 3 : correct > total * 0.5 ? 1 : 0
      if (affinityBonus > 0) {
        const affinity = { ...next.characterAffinity }
        const chars = ['luna', 'mochi', ...(correct === total ? ['pika', 'stella'] : ['hana'])]
        for (const c of chars) {
          affinity[c] = Math.min(100, (affinity[c] ?? 0) + affinityBonus)
        }
        next.characterAffinity = affinity
      }

      // Check character unlocks
      for (const char of CHARACTERS) {
        if (
          !next.unlockedCharacters.includes(char.id) &&
          next.xp >= char.unlockXP
        ) {
          next.unlockedCharacters = [...next.unlockedCharacters, char.id]
        }
      }
      // Stella: also unlock on streak 7
      if (next.streak >= 7 && !next.unlockedCharacters.includes('stella')) {
        next.unlockedCharacters = [...next.unlockedCharacters, 'stella']
      }

      // Check badges
      const newBadges = checkNewBadges(next)
      if (newBadges.length > 0) {
        next.badges = [
          ...next.badges,
          ...newBadges.map((b) => b.id),
        ]
        const bonusXP = newBadges.reduce((sum, b) => sum + b.xpReward, 0)
        next.xp += bonusXP
        next.level = getLevel(next.xp)
      }

      save(next)
      return { xpGained, newStreak, correct, total, newBadges }
    },
    [progress, save]
  )

  const setFavoriteCharacter = useCallback(
    (id: string) => save({ ...progress, favoriteCharacter: id }),
    [progress, save]
  )

  const resetProgress = useCallback(() => {
    save({ ...DEFAULT_PROGRESS })
  }, [save])

  return { progress, loaded, completeLesson, setFavoriteCharacter, resetProgress }
}
