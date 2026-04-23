'use client'
import { useState } from 'react'
import type { Question } from '@/types'

interface Props {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: boolean
  isCorrect: boolean | null
}

export default function FillInBlank({ question, onAnswer, showFeedback, isCorrect }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const choices = question.choices ?? []

  const handle = (choice: string) => {
    if (showFeedback) return
    setSelected(choice)
    onAnswer(choice)
  }

  // Split prompt on ___ for display
  const parts = question.prompt.split('___')

  const getBtnStyle = (choice: string) => {
    if (!showFeedback) {
      return selected === choice
        ? 'bg-luna-DEFAULT text-white border-luna-DEFAULT'
        : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:border-luna-DEFAULT text-gray-800 dark:text-gray-100'
    }
    if (choice === question.answer) return 'bg-green-100 border-green-500 text-green-800'
    if (choice === selected && !isCorrect) return 'bg-red-100 border-red-500 text-red-800'
    return 'bg-white dark:bg-gray-800 border-gray-200 text-gray-400'
  }

  return (
    <div>
      <div className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-6 leading-relaxed">
        {parts[0]}
        <span
          className={`inline-block min-w-[80px] mx-2 px-4 py-1 rounded-lg border-b-4 text-center transition-all duration-200 ${
            selected
              ? isCorrect === null
                ? 'border-luna-DEFAULT bg-luna-light text-luna-dark'
                : isCorrect
                ? 'border-green-500 bg-green-100 text-green-800'
                : 'border-red-500 bg-red-100 text-red-800'
              : 'border-gray-400 bg-gray-100 text-gray-400'
          }`}
        >
          {selected ?? '　　　'}
        </span>
        {parts[1]}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => handle(choice)}
            disabled={showFeedback}
            className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-150 active:scale-95 ${getBtnStyle(choice)}`}
          >
            {choice}
            {showFeedback && choice === question.answer && <span className="ml-1">✓</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
