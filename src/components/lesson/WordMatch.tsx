'use client'
import { useState, useEffect } from 'react'
import type { Question } from '@/types'

interface Props {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: boolean
  isCorrect: boolean | null
}

export default function WordMatch({ question, onAnswer, showFeedback, isCorrect }: Props) {
  const pairs = question.pairs ?? []
  const [leftSelected, setLeftSelected] = useState<string | null>(null)
  const [rightSelected, setRightSelected] = useState<string | null>(null)
  const [matched, setMatched] = useState<Record<string, string>>({})
  const [wrongPair, setWrongPair] = useState<string | null>(null)

  const leftItems = pairs.map((p) => p.left)
  const rightItems = useState(() => [...pairs.map((p) => p.right)].sort(() => Math.random() - 0.5))[0]

  const isAllMatched = Object.keys(matched).length === pairs.length

  useEffect(() => {
    if (isAllMatched) {
      const answerStr = pairs.map((p) => `${p.left}:${p.right}`).join(',')
      onAnswer(answerStr)
    }
  }, [isAllMatched]) // eslint-disable-line

  const handleLeft = (item: string) => {
    if (showFeedback || matched[item]) return
    setLeftSelected(item === leftSelected ? null : item)
  }

  const handleRight = (item: string) => {
    if (showFeedback || Object.values(matched).includes(item)) return
    if (!leftSelected) {
      setRightSelected(item === rightSelected ? null : item)
      return
    }
    // Try to match
    const correctRight = pairs.find((p) => p.left === leftSelected)?.right
    if (correctRight === item) {
      setMatched((m) => ({ ...m, [leftSelected]: item }))
      setLeftSelected(null)
      setRightSelected(null)
    } else {
      setWrongPair(leftSelected)
      setTimeout(() => {
        setWrongPair(null)
        setLeftSelected(null)
      }, 600)
    }
  }

  const getLeftStyle = (item: string) => {
    if (matched[item]) return 'bg-green-100 border-green-400 text-green-800'
    if (wrongPair === item) return 'bg-red-100 border-red-400 animate-shake'
    if (leftSelected === item) return 'bg-luna-light border-luna-DEFAULT text-luna-dark font-bold'
    return 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:border-luna-DEFAULT'
  }

  const getRightStyle = (item: string) => {
    if (Object.values(matched).includes(item)) return 'bg-green-100 border-green-400 text-green-800'
    if (rightSelected === item) return 'bg-luna-light border-luna-DEFAULT text-luna-dark font-bold'
    return 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:border-luna-DEFAULT'
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">
        {question.prompt}
      </h2>
      <p className="text-sm text-gray-500 mb-4">左の単語をタップ → 右の意味をタップで結びつけよう</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-2">
          {leftItems.map((item) => (
            <button
              key={item}
              onClick={() => handleLeft(item)}
              disabled={showFeedback || !!matched[item]}
              className={`px-3 py-3 rounded-xl border-2 text-sm font-medium text-center transition-all duration-150 ${getLeftStyle(item)}`}
            >
              {item}
              {matched[item] && <span className="ml-1">✓</span>}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {rightItems.map((item) => (
            <button
              key={item}
              onClick={() => handleRight(item)}
              disabled={showFeedback || Object.values(matched).includes(item)}
              className={`px-3 py-3 rounded-xl border-2 text-sm font-medium text-center transition-all duration-150 ${getRightStyle(item)}`}
            >
              {item}
              {Object.values(matched).includes(item) && <span className="ml-1">✓</span>}
            </button>
          ))}
        </div>
      </div>
      {isAllMatched && !showFeedback && (
        <p className="mt-4 text-center text-green-600 font-bold animate-bounce-in">
          全部マッチ！🎉
        </p>
      )}
    </div>
  )
}
