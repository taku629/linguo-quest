import type { WeakItem } from '@/types'

// Simple spaced-repetition intervals (days)
const INTERVALS = [1, 2, 4, 7, 14, 30]

export const getNextReviewDate = (wrongCount: number): string => {
  const intervalIndex = Math.min(wrongCount - 1, INTERVALS.length - 1)
  const days = INTERVALS[Math.max(0, intervalIndex)]
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}

export const isDueForReview = (item: WeakItem): boolean => {
  const today = new Date().toISOString().split('T')[0]
  return item.nextReview <= today
}

export const updateWeakItem = (
  weakItems: WeakItem[],
  questionId: string,
  isCorrect: boolean
): WeakItem[] => {
  const existing = weakItems.find((w) => w.questionId === questionId)
  const today = new Date().toISOString().split('T')[0]

  if (!isCorrect) {
    if (existing) {
      return weakItems.map((w) =>
        w.questionId === questionId
          ? {
              ...w,
              wrongCount: w.wrongCount + 1,
              lastSeen: today,
              nextReview: getNextReviewDate(w.wrongCount + 1),
            }
          : w
      )
    }
    return [
      ...weakItems,
      {
        questionId,
        wrongCount: 1,
        lastSeen: today,
        nextReview: getNextReviewDate(1),
      },
    ]
  }

  // Correct: reduce wrongCount or remove
  if (existing) {
    if (existing.wrongCount <= 1) {
      return weakItems.filter((w) => w.questionId !== questionId)
    }
    return weakItems.map((w) =>
      w.questionId === questionId
        ? {
            ...w,
            wrongCount: w.wrongCount - 1,
            lastSeen: today,
            nextReview: getNextReviewDate(w.wrongCount - 1),
          }
        : w
    )
  }

  return weakItems
}

export const getDueReviews = (weakItems: WeakItem[]): WeakItem[] =>
  weakItems.filter(isDueForReview).sort((a, b) => b.wrongCount - a.wrongCount)
