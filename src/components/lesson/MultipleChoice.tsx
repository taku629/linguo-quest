'use client'
import { useState } from 'react'
import type { Question } from '@/types'

interface Props {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: boolean
  isCorrect: boolean | null
}

const OPTION_COLORS = ['#7C3AED', '#0891B2', '#D97706', '#DB2777']

export default function MultipleChoice({ question, onAnswer, showFeedback, isCorrect }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const choices = question.choices ?? []

  const handle = (choice: string) => {
    if (showFeedback) return
    setSelected(choice)
    onAnswer(choice)
  }

  const getBg = (choice: string, idx: number) => {
    if (!showFeedback || choice !== selected) {
      return selected === choice ? OPTION_COLORS[idx] + '20' : 'white'
    }
    if (choice === question.answer) return '#D1FAE5'
    if (choice === selected && !isCorrect) return '#FEE2E2'
    return 'white'
  }

  const getBorder = (choice: string, idx: number) => {
    if (!showFeedback) {
      return selected === choice ? `2px solid ${OPTION_COLORS[idx]}` : '2px solid #E5E7EB'
    }
    if (choice === question.answer) return '2px solid #059669'
    if (choice === selected && !isCorrect) return '2px solid #DC2626'
    return '2px solid #E5E7EB'
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 leading-snug">
        {question.prompt}
      </h2>
      {choices.map((choice, idx) => (
        <button
          key={choice}
          onClick={() => handle(choice)}
          disabled={showFeedback}
          className="w-full text-left px-5 py-4 rounded-2xl text-base font-medium transition-all duration-200 active:scale-95 disabled:cursor-default"
          style={{ background: getBg(choice, idx), border: getBorder(choice, idx) }}
        >
          <span className="mr-3 text-sm font-bold text-gray-400">
            {String.fromCharCode(65 + idx)}
          </span>
          {choice}
          {showFeedback && choice === question.answer && (
            <span className="float-right text-green-600">✓</span>
          )}
          {showFeedback && choice === selected && !isCorrect && choice !== question.answer && (
            <span className="float-right text-red-500">✗</span>
          )}
        </button>
      ))}
    </div>
  )
}
