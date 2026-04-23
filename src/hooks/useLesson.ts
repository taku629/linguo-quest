'use client'
import { useState, useCallback } from 'react'
import type { Question, AnswerRecord } from '@/types'

const MAX_LIVES = 3

export function useLesson(questions: Question[]) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [lives, setLives] = useState(MAX_LIVES)
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null)
  const [finished, setFinished] = useState(false)

  const currentQuestion = questions[currentIndex]
  const progress = (currentIndex / questions.length) * 100

  const submitAnswer = useCallback(
    (userAnswer: string) => {
      if (!currentQuestion || showFeedback) return

      const isCorrect =
        userAnswer.trim().toLowerCase() ===
        currentQuestion.answer.trim().toLowerCase()

      const record: AnswerRecord = {
        questionId: currentQuestion.id,
        isCorrect,
        userAnswer,
      }

      setAnswers((prev) => [...prev, record])
      setLastCorrect(isCorrect)
      setShowFeedback(true)

      if (!isCorrect) {
        setLives((prev) => Math.max(0, prev - 1))
        setConsecutiveCorrect(0)
      } else {
        setConsecutiveCorrect((prev) => prev + 1)
      }
    },
    [currentQuestion, showFeedback]
  )

  const advance = useCallback(() => {
    setShowFeedback(false)
    setLastCorrect(null)
    if (currentIndex + 1 >= questions.length || lives === 0) {
      setFinished(true)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }, [currentIndex, questions.length, lives])

  return {
    currentQuestion,
    currentIndex,
    answers,
    lives,
    maxLives: MAX_LIVES,
    consecutiveCorrect,
    showFeedback,
    lastCorrect,
    finished,
    progress,
    submitAnswer,
    advance,
  }
}
