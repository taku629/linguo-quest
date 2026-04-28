'use client'
import { useMemo, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUserProgress } from '@/hooks/useUserProgress'
import { useLesson } from '@/hooks/useLesson'
import { getReviewQuestions } from '@/data/questions'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import { getDueReviews } from '@/utils/review'
import QuestionRenderer from '@/components/lesson/QuestionRenderer'
import ProgressBar from '@/components/ui/ProgressBar'
import CharacterAvatar from '@/components/characters/CharacterAvatar'

const AUTO_ADVANCE_MS = 1500

export default function ReviewPage() {
  const router = useRouter()
  const { progress, completeLesson } = useUserProgress()
  const dueReviews = getDueReviews(progress.weakItems)
  const hana = getCharacter('hana')

  const questions = useMemo(
    () => getReviewQuestions(dueReviews.map((r) => r.questionId), 8),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const {
    currentQuestion, currentIndex, answers,
    showFeedback, lastCorrect, finished,
    progress: lessonProgress, submitAnswer, advance,
  } = useLesson(questions)

  const resultsSaved = useRef(false)
  const hasAdvancedRef = useRef(false)
  const charBumpsRef = useRef<Record<string, number>>({})
  const lastBumpedRef = useRef<string | null>(null)

  useEffect(() => {
    if (finished && !resultsSaved.current) {
      resultsSaved.current = true
      const result = completeLesson(answers, charBumpsRef.current)
      sessionStorage.setItem('lessonResult', JSON.stringify(result))
      sessionStorage.setItem('lessonAnswers', JSON.stringify(answers))
      router.push('/result')
    }
  }, [finished, answers, completeLesson, router])

  // Auto-advance on correct
  useEffect(() => {
    hasAdvancedRef.current = false
    if (!showFeedback || !lastCorrect) return
    const t = setTimeout(() => {
      if (!hasAdvancedRef.current) {
        hasAdvancedRef.current = true
        advance()
      }
    }, AUTO_ADVANCE_MS)
    return () => clearTimeout(t)
  }, [showFeedback, lastCorrect, advance])

  const handleManualAdvance = () => {
    if (hasAdvancedRef.current) return
    hasAdvancedRef.current = true
    advance()
  }

  // Stable hana message per question (recalculates only on question change)
  const hanaMsg = useMemo(() => {
    if (!currentQuestion) return ''
    return getRandomDialogue(hana, 'encouragement')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion?.id])

  // Track hana affinity exactly once per question-feedback pair
  useEffect(() => {
    if (!showFeedback || !currentQuestion) return
    if (lastBumpedRef.current === currentQuestion.id) return
    lastBumpedRef.current = currentQuestion.id
    charBumpsRef.current['hana'] = (charBumpsRef.current['hana'] ?? 0) + 1
  }, [showFeedback, currentQuestion?.id])

  if (dueReviews.length === 0) {
    return (
      <div className="px-4 pt-8 flex flex-col items-center gap-6">
        <CharacterAvatar characterId="hana" emotion="happy" size={100} animate />
        <div className="text-center">
          <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-2">復習完了！</h2>
          <p className="text-gray-500 text-sm">今日の復習は全て終わりました 🌸</p>
        </div>
        <Link href="/">
          <button className="px-8 py-4 rounded-2xl font-bold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            ホームに戻る
          </button>
        </Link>
      </div>
    )
  }

  if (!currentQuestion) return null

  return (
    <div className="px-4 pt-4 pb-6 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-3 mb-3">
        <Link href="/" className="text-gray-400 text-xl leading-none">✕</Link>
        <div className="flex-1">
          <ProgressBar value={lessonProgress} color="#D97706" height={10} />
        </div>
        <span className="text-xs text-gray-400">{currentIndex + 1}/{questions.length}</span>
      </div>

      {/* Hana guidance bubble */}
      <div className="flex items-center gap-3 mb-4 lesson-card p-3">
        <CharacterAvatar
          characterId="hana"
          emotion={showFeedback ? (lastCorrect ? 'happy' : 'sad') : 'default'}
          size={48}
        />
        <p className="text-sm text-gray-700 dark:text-gray-200 font-medium leading-snug">
          {showFeedback && !lastCorrect
            ? currentQuestion.explanation
            : showFeedback && lastCorrect
            ? getRandomDialogue(hana, 'correct')
            : hanaMsg}
        </p>
      </div>

      {/* Category tags */}
      <div className="flex gap-2 mb-4">
        <span className="px-3 py-1 rounded-full bg-hana-light text-hana-dark text-xs font-bold">
          📖 復習
        </span>
        <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold">
          {currentQuestion.category}
        </span>
      </div>

      {/* Question */}
      <div className="lesson-card p-5 mb-4">
        <QuestionRenderer
          question={currentQuestion}
          onAnswer={submitAnswer}
          showFeedback={showFeedback}
          isCorrect={lastCorrect}
        />
      </div>

      {showFeedback && (
        <button
          onClick={handleManualAdvance}
          className={`w-full py-4 rounded-2xl font-bold text-white text-lg transition-all active:scale-95 relative overflow-hidden ${
            lastCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-hana-DEFAULT hover:bg-amber-700'
          }`}
        >
          {currentIndex + 1 < questions.length
            ? lastCorrect ? 'タップで次へ →' : '次へ →'
            : '復習完了 🌸'}
          {lastCorrect && (
            <span className="absolute bottom-0 left-0 h-1 bg-white/30 animate-countdown w-full" />
          )}
        </button>
      )}
    </div>
  )
}
