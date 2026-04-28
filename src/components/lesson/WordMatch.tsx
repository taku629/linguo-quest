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
  const [celebrating, setCelebrating] = useState(false)

  const leftItems = pairs.map((p) => p.left)
  const rightItems = useState(() => [...pairs.map((p) => p.right)].sort(() => Math.random() - 0.5))[0]

  const isAllMatched = Object.keys(matched).length === pairs.length

  useEffect(() => {
    if (isAllMatched) {
      const answerStr = pairs.map((p) => `${p.left}:${p.right}`).join(',')
      onAnswer(answerStr)
      // Trigger celebration animation
      setCelebrating(true)
      const t = setTimeout(() => setCelebrating(false), 800)
      return () => clearTimeout(t)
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

  const matchedCount = Object.keys(matched).length

  const getLeftStyle = (item: string) => {
    if (matched[item]) return 'bg-green-100 border-green-400 text-green-800 scale-[1.02]'
    if (wrongPair === item) return 'bg-red-100 border-red-400 animate-shake'
    if (leftSelected === item) return 'bg-luna-light border-luna-DEFAULT text-luna-dark font-bold ring-2 ring-luna-DEFAULT/30'
    return 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:border-luna-DEFAULT'
  }

  const getRightStyle = (item: string) => {
    if (Object.values(matched).includes(item)) return 'bg-green-100 border-green-400 text-green-800 scale-[1.02]'
    if (rightSelected === item) return 'bg-luna-light border-luna-DEFAULT text-luna-dark font-bold ring-2 ring-luna-DEFAULT/30'
    return 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:border-luna-DEFAULT'
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">
        {question.prompt}
      </h2>

      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-4">
        <p className="text-xs text-gray-400">
          左をタップ → 右の意味をタップで結ぼう
        </p>
        <div className="ml-auto flex gap-1">
          {pairs.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i < matchedCount ? 'bg-green-400 scale-125' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className={`grid grid-cols-2 gap-3 transition-all duration-300 ${celebrating ? 'scale-[1.01]' : ''}`}>
        <div className="flex flex-col gap-2">
          {leftItems.map((item) => (
            <button
              key={item}
              onClick={() => handleLeft(item)}
              disabled={showFeedback || !!matched[item]}
              className={`px-3 py-3 rounded-xl border-2 text-sm font-medium text-center transition-all duration-150 ${getLeftStyle(item)}`}
            >
              {item}
              {matched[item] && <span className="ml-1 text-green-600">✓</span>}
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
              {Object.values(matched).includes(item) && <span className="ml-1 text-green-600">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {isAllMatched && !showFeedback && (
        <p className="mt-4 text-center text-green-600 font-black text-lg animate-bounce-in">
          🎉 全部マッチ！完璧！
        </p>
      )}
    </div>
  )
}
