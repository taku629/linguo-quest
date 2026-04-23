'use client'
import { useState } from 'react'
import type { Question } from '@/types'

interface Props {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: boolean
  isCorrect: boolean | null
}

export default function TrueFalse({ question, onAnswer, showFeedback, isCorrect }: Props) {
  const [selected, setSelected] = useState<string | null>(null)

  const handle = (value: string) => {
    if (showFeedback) return
    setSelected(value)
    onAnswer(value)
  }

  const getBtnStyle = (value: string) => {
    const base = 'flex-1 py-10 rounded-2xl text-2xl font-bold border-4 transition-all duration-200 active:scale-95 flex flex-col items-center gap-2'
    if (!showFeedback) {
      if (selected === value) {
        return value === 'True'
          ? `${base} bg-emerald-100 border-emerald-500 text-emerald-700`
          : `${base} bg-rose-100 border-rose-500 text-rose-700`
      }
      return value === 'True'
        ? `${base} bg-white dark:bg-gray-800 border-emerald-200 hover:bg-emerald-50 text-emerald-600`
        : `${base} bg-white dark:bg-gray-800 border-rose-200 hover:bg-rose-50 text-rose-600`
    }
    // Feedback state
    if (value === question.answer) {
      return value === 'True'
        ? `${base} bg-emerald-100 border-emerald-500 text-emerald-700`
        : `${base} bg-rose-100 border-rose-500 text-rose-700`
    }
    if (value === selected && !isCorrect) {
      return `${base} bg-gray-100 border-gray-300 text-gray-400 opacity-50`
    }
    return `${base} bg-gray-50 border-gray-200 text-gray-300 opacity-30`
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-6 leading-snug">
        {question.prompt}
      </h2>
      <div className="flex gap-4">
        <button onClick={() => handle('True')} disabled={showFeedback} className={getBtnStyle('True')}>
          <span>⭕</span>
          <span>True</span>
          {showFeedback && 'True' === question.answer && (
            <span className="text-sm">正解！</span>
          )}
        </button>
        <button onClick={() => handle('False')} disabled={showFeedback} className={getBtnStyle('False')}>
          <span>❌</span>
          <span>False</span>
          {showFeedback && 'False' === question.answer && (
            <span className="text-sm">正解！</span>
          )}
        </button>
      </div>
    </div>
  )
}
