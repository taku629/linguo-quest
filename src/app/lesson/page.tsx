'use client'
import { useMemo, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useLesson } from '@/hooks/useLesson'
import { useUserProgress } from '@/hooks/useUserProgress'
import { getRandomQuestions } from '@/data/questions'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import QuestionRenderer from '@/components/lesson/QuestionRenderer'
import ProgressBar from '@/components/ui/ProgressBar'
import HeartLife from '@/components/ui/HeartLife'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import type { CharacterEmotion } from '@/types'

const LESSON_SIZE = 8
const AUTO_ADVANCE_MS = 1200

function Confetti() {
  const colors = ['#7C3AED', '#F59E0B', '#DB2777', '#059669', '#0891B2']
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}px`,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${0.8 + Math.random() * 0.8}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

function ComboLabel({ count }: { count: number }) {
  if (count < 3) return null
  const milestone = count >= 7 ? 7 : count >= 5 ? 5 : 3
  const labels: Record<number, { text: string; color: string }> = {
    3: { text: '3問連続！', color: '#059669' },
    5: { text: '5問連続！熱い！', color: '#D97706' },
    7: { text: '7問連続！天才！', color: '#7C3AED' },
  }
  const { text, color } = labels[milestone]
  return (
    <span
      className="ml-2 text-xs font-black animate-bounce-in px-2 py-0.5 rounded-full text-white"
      style={{ backgroundColor: color }}
    >
      🔥 {text}
    </span>
  )
}

export default function LessonPage() {
  const router = useRouter()
  const { progress, completeLesson } = useUserProgress()

  const category = useMemo(() => {
    if (typeof window === 'undefined') return undefined
    return sessionStorage.getItem('lessonCategory') ?? undefined
  }, [])

  const questions = useMemo(() => getRandomQuestions(LESSON_SIZE, category), [category])
  const {
    currentQuestion, currentIndex, answers,
    lives, maxLives, consecutiveCorrect,
    showFeedback, lastCorrect, finished,
    progress: lessonProgress, submitAnswer, advance,
  } = useLesson(questions)

  const resultsSaved = useRef(false)
  const hasAdvancedRef = useRef(false)
  const charBumpsRef = useRef<Record<string, number>>({})
  const lastBumpedRef = useRef<string | null>(null)

  // Memoized character reaction — prevents random dialogue from changing on every re-render
  const charReaction = useMemo((): { id: string; emotion: CharacterEmotion; msg: string } => {
    const favoriteChar = getCharacter(progress.favoriteCharacter ?? 'luna')
    if (showFeedback && lastCorrect !== null) {
      if (lastCorrect) {
        if (consecutiveCorrect >= 5) {
          return { id: 'stella', emotion: 'excited', msg: getRandomDialogue(getCharacter('stella'), 'correct') }
        }
        if (consecutiveCorrect >= 3) {
          return { id: 'pika', emotion: 'excited', msg: getRandomDialogue(getCharacter('pika'), 'correct') }
        }
        return { id: favoriteChar.id, emotion: 'happy', msg: getRandomDialogue(favoriteChar, 'correct') }
      } else {
        return { id: 'hana', emotion: 'sad', msg: getRandomDialogue(getCharacter('hana'), 'incorrect') }
      }
    }
    if (lives === 1) {
      return { id: favoriteChar.id, emotion: 'thinking', msg: 'ライフが残り1個！慎重に…' }
    }
    // Idle: new mochi greeting per question
    return { id: 'mochi', emotion: 'default', msg: getRandomDialogue(getCharacter('mochi'), 'greeting') }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showFeedback, lastCorrect, consecutiveCorrect, lives, progress.favoriteCharacter, currentQuestion?.id])

  const { id: charId, emotion: charEmotion, msg: charMsg } = charReaction

  // Track character affinity exactly once per question-feedback pair
  useEffect(() => {
    if (!showFeedback || !currentQuestion) return
    const key = `${currentQuestion.id}:${charId}`
    if (lastBumpedRef.current === key) return
    lastBumpedRef.current = key
    charBumpsRef.current[charId] = (charBumpsRef.current[charId] ?? 0) + 1
  }, [showFeedback, currentQuestion?.id, charId])

  useEffect(() => {
    if (finished && !resultsSaved.current) {
      resultsSaved.current = true
      const result = completeLesson(answers, charBumpsRef.current)
      sessionStorage.setItem('lessonResult', JSON.stringify(result))
      sessionStorage.setItem('lessonAnswers', JSON.stringify(answers))
      router.push('/result')
    }
  }, [finished, answers, completeLesson, router])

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

  if (!currentQuestion) return null

  const showConfetti = showFeedback && lastCorrect && consecutiveCorrect >= 3

  return (
    <div className="px-4 pt-4 pb-6 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-3 mb-4">
        <Link href="/" className="text-gray-400 hover:text-gray-600 text-xl leading-none">✕</Link>
        <div className="flex-1">
          <ProgressBar value={lessonProgress} color="#7C3AED" height={10} />
        </div>
        <HeartLife lives={lives} maxLives={maxLives} />
      </div>

      {/* Counter + category badge */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-2 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-luna-light text-luna-dark text-xs font-bold">
            {currentQuestion.category}
          </span>
          {category && (
            <span className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 text-xs">
              絞り込み中
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 flex-shrink-0">{currentIndex + 1}/{questions.length}</p>
      </div>

      {/* Difficulty badge */}
      <div className="mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
          currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {currentQuestion.difficulty === 'easy' ? '初級' :
           currentQuestion.difficulty === 'medium' ? '中級' : '上級'}
        </span>
      </div>

      {/* Question card */}
      <div className="lesson-card p-5 mb-4">
        <QuestionRenderer
          question={currentQuestion}
          onAnswer={submitAnswer}
          showFeedback={showFeedback}
          isCorrect={lastCorrect}
        />
      </div>

      {/* Feedback panel */}
      {showFeedback && (
        <>
          {showConfetti && <Confetti />}

          <div className={`rounded-2xl p-4 mb-3 animate-slide-up ${
            lastCorrect
              ? 'bg-green-50 dark:bg-green-900/30 border border-green-200'
              : 'bg-red-50 dark:bg-red-900/30 border border-red-200'
          }`}>
            <div className="flex items-start gap-3">
              <CharacterAvatar characterId={charId} emotion={charEmotion} size={52} />
              <div className="flex-1 min-w-0">
                <p className={`font-bold text-sm mb-1 flex items-center flex-wrap gap-1 ${lastCorrect ? 'text-green-700' : 'text-red-600'}`}>
                  {lastCorrect ? '✓ 正解！' : '✗ 不正解'}
                  {lastCorrect && <ComboLabel count={consecutiveCorrect} />}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{charMsg}</p>
                <div className={`p-2 rounded-lg ${lastCorrect ? 'bg-white/70 dark:bg-gray-800/50' : 'bg-white dark:bg-gray-800'}`}>
                  <p className="text-xs text-gray-400 mb-0.5">💡 解説</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleManualAdvance}
            className={`w-full py-4 rounded-2xl font-bold text-white text-lg transition-all active:scale-95 relative overflow-hidden ${
              lastCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {currentIndex + 1 < questions.length
              ? lastCorrect ? 'タップで次へ →' : '次へ →'
              : '結果を見る 🎉'}
            {lastCorrect && (
              <span className="absolute bottom-0 left-0 h-1 bg-white/30 animate-countdown w-full" />
            )}
          </button>
        </>
      )}
    </div>
  )
}
