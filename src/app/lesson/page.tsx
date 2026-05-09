'use client'
import { useMemo, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useLesson } from '@/hooks/useLesson'
import { useUserProgress } from '@/hooks/useUserProgress'
import { getRandomQuestions } from '@/data/questions'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import MultipleChoice from '@/components/lesson/MultipleChoice'
import WordMatch from '@/components/lesson/WordMatch'
import FillInBlank from '@/components/lesson/FillInBlank'
import WordOrder from '@/components/lesson/WordOrder'
import TrueFalse from '@/components/lesson/TrueFalse'
import ProgressBar from '@/components/ui/ProgressBar'
import HeartLife from '@/components/ui/HeartLife'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import type { CharacterEmotion } from '@/types'
import { useSound } from '@/hooks/useSound'

const LESSON_SIZE = 8

function Confetti() {
  const colors = ['#7C3AED', '#F59E0B', '#DB2777', '#059669', '#0891B2']
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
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

export default function LessonPage() {
  const router = useRouter()
  const { progress, completeLesson } = useUserProgress()
  const questions = useMemo(() => getRandomQuestions(LESSON_SIZE), [])
  const {
    currentQuestion, currentIndex, answers,
    lives, maxLives, consecutiveCorrect,
    showFeedback, lastCorrect, finished,
    progress: lessonProgress, submitAnswer, advance,
  } = useLesson(questions)

  const resultsSaved = useRef(false)
  const { play } = useSound()
  const prevFeedback = useRef<boolean | null>(null)

  useEffect(() => {
    if (showFeedback && lastCorrect !== null && lastCorrect !== prevFeedback.current) {
      prevFeedback.current = lastCorrect
      if (lastCorrect) {
        if (consecutiveCorrect >= 3) play('streak')
        else play('correct')
      } else {
        play('incorrect')
      }
    }
  }, [showFeedback, lastCorrect, consecutiveCorrect, play])

  useEffect(() => {
    if (finished && !resultsSaved.current) {
      resultsSaved.current = true
      const result = completeLesson(answers)
      // Store result for result page
      sessionStorage.setItem('lessonResult', JSON.stringify(result))
      sessionStorage.setItem('lessonAnswers', JSON.stringify(answers))
      router.push('/result')
    }
  }, [finished, answers, completeLesson, router])

  if (!currentQuestion) return null

  // Which character to show based on context
  const getReactionChar = (): { id: string; emotion: CharacterEmotion; msg: string } => {
    if (showFeedback && lastCorrect !== null) {
      if (lastCorrect) {
        if (consecutiveCorrect >= 3) {
          const pika = getCharacter('pika')
          return { id: 'pika', emotion: 'excited', msg: getRandomDialogue(pika, 'correct') }
        }
        const luna = getCharacter('luna')
        return { id: 'luna', emotion: 'happy', msg: getRandomDialogue(luna, 'correct') }
      } else {
        const hana = getCharacter('hana')
        return { id: 'hana', emotion: 'sad', msg: getRandomDialogue(hana, 'incorrect') }
      }
    }
    if (lives === 1) {
      const luna = getCharacter('luna')
      return { id: 'luna', emotion: 'thinking', msg: 'ライフが残り1個！慎重に…' }
    }
    return { id: 'mochi', emotion: 'default', msg: getRandomDialogue(getCharacter('mochi'), 'greeting') }
  }

  const { id: charId, emotion: charEmotion, msg: charMsg } = getReactionChar()

  return (
    <div className="px-4 pt-4 pb-6 min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-3 mb-4">
        <Link href="/" className="text-gray-400 hover:text-gray-600 text-xl">✕</Link>
        <div className="flex-1">
          <ProgressBar value={lessonProgress} color="#7C3AED" height={10} />
        </div>
        <HeartLife lives={lives} maxLives={maxLives} />
      </div>

      {/* Question counter */}
      <p className="text-xs text-gray-400 mb-3 text-right">{currentIndex + 1} / {questions.length}</p>

      {/* Category badge */}
      <div className="flex gap-2 mb-4">
        <span className="px-3 py-1 rounded-full bg-luna-light text-luna-dark text-xs font-bold">
          {currentQuestion.category}
        </span>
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
      <div className="lesson-card p-5 flex-1 mb-4">
        {currentQuestion.questionType === 'multiple_choice' && (
          <MultipleChoice question={currentQuestion} onAnswer={submitAnswer} showFeedback={showFeedback} isCorrect={lastCorrect} />
        )}
        {currentQuestion.questionType === 'word_match' && (
          <WordMatch question={currentQuestion} onAnswer={submitAnswer} showFeedback={showFeedback} isCorrect={lastCorrect} />
        )}
        {currentQuestion.questionType === 'fill_in_blank' && (
          <FillInBlank question={currentQuestion} onAnswer={submitAnswer} showFeedback={showFeedback} isCorrect={lastCorrect} />
        )}
        {currentQuestion.questionType === 'word_order' && (
          <WordOrder question={currentQuestion} onAnswer={submitAnswer} showFeedback={showFeedback} isCorrect={lastCorrect} />
        )}
        {currentQuestion.questionType === 'true_false' && (
          <TrueFalse question={currentQuestion} onAnswer={submitAnswer} showFeedback={showFeedback} isCorrect={lastCorrect} />
        )}
      </div>

      {/* Feedback panel */}
      {showFeedback && (
        <>
          {lastCorrect && consecutiveCorrect >= 3 && <Confetti />}
          <div
            className={`rounded-2xl p-4 mb-4 animate-slide-up ${
              lastCorrect
                ? 'bg-green-50 dark:bg-green-900/30 border border-green-200'
                : 'bg-red-50 dark:bg-red-900/30 border border-red-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <CharacterAvatar characterId={charId} emotion={charEmotion} size={52} />
              <div className="flex-1">
                <p className={`font-bold text-sm mb-1 ${lastCorrect ? 'text-green-700' : 'text-red-600'}`}>
                  {lastCorrect
                    ? consecutiveCorrect >= 3 ? `🔥 ${consecutiveCorrect}問連続正解！` : '✓ 正解！'
                    : '✗ 不正解'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{charMsg}</p>
                {!lastCorrect && (
                  <div className="mt-2 p-2 rounded-lg bg-white dark:bg-gray-800">
                    <p className="text-xs text-gray-500">💡 解説</p>
                    <p className="text-sm text-gray-700 dark:text-gray-200 mt-0.5">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={advance}
            className={`w-full py-4 rounded-2xl font-bold text-white text-lg transition-all active:scale-95 ${
              lastCorrect
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {currentIndex + 1 < questions.length ? '次へ →' : '結果を見る 🎉'}
          </button>
        </>
      )}
    </div>
  )
}
