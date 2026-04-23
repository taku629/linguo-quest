'use client'
import { useState } from 'react'
import type { Question } from '@/types'

interface Props {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: boolean
  isCorrect: boolean | null
}

export default function WordOrder({ question, onAnswer, showFeedback, isCorrect }: Props) {
  const originalWords = question.words ?? []
  const [bank, setBank] = useState<{ word: string; id: number }[]>(
    () => [...originalWords].sort(() => Math.random() - 0.5).map((w, i) => ({ word: w, id: i }))
  )
  const [answer, setAnswer] = useState<{ word: string; id: number }[]>([])
  const [submitted, setSubmitted] = useState(false)

  const addWord = (item: { word: string; id: number }) => {
    if (showFeedback || submitted) return
    setBank((b) => b.filter((x) => x.id !== item.id))
    setAnswer((a) => [...a, item])
  }

  const removeWord = (item: { word: string; id: number }) => {
    if (showFeedback || submitted) return
    setAnswer((a) => a.filter((x) => x.id !== item.id))
    setBank((b) => [...b, item])
  }

  const submit = () => {
    if (answer.length === 0 || submitted) return
    setSubmitted(true)
    onAnswer(answer.map((x) => x.word).join(' '))
  }

  const answerText = answer.map((x) => x.word).join(' ')

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">{question.prompt}</h2>
      <p className="text-sm text-gray-500 mb-4">単語をタップして並べ替えよう</p>

      {/* Answer area */}
      <div
        className={`min-h-[64px] w-full rounded-2xl border-2 p-3 mb-4 flex flex-wrap gap-2 transition-colors ${
          showFeedback
            ? isCorrect
              ? 'bg-green-50 border-green-400'
              : 'bg-red-50 border-red-400'
            : 'bg-gray-50 dark:bg-gray-800 border-dashed border-gray-300 dark:border-gray-600'
        }`}
      >
        {answer.length === 0 && !showFeedback && (
          <span className="text-gray-400 text-sm self-center">ここに並べよう…</span>
        )}
        {answer.map((item) => (
          <button
            key={item.id}
            onClick={() => removeWord(item)}
            disabled={showFeedback}
            className="px-3 py-1.5 rounded-lg bg-luna-DEFAULT text-white text-sm font-medium shadow active:scale-95 transition-transform"
          >
            {item.word}
          </button>
        ))}
      </div>

      {/* Word bank */}
      <div className="flex flex-wrap gap-2 mb-4">
        {bank.map((item) => (
          <button
            key={item.id}
            onClick={() => addWord(item)}
            disabled={showFeedback}
            className="px-3 py-2 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 active:scale-95 transition-all hover:border-luna-DEFAULT"
          >
            {item.word}
          </button>
        ))}
      </div>

      {/* Submit button */}
      {!submitted && !showFeedback && (
        <button
          onClick={submit}
          disabled={answer.length === 0}
          className="w-full py-3 rounded-2xl bg-luna-DEFAULT text-white font-bold disabled:opacity-40 transition-opacity active:scale-95"
        >
          確認する
        </button>
      )}

      {showFeedback && !isCorrect && (
        <div className="mt-3 p-3 rounded-xl bg-green-50 border border-green-200">
          <p className="text-xs text-gray-500 mb-1">正しい答え：</p>
          <p className="text-sm font-bold text-green-700">{question.answer}</p>
        </div>
      )}
    </div>
  )
}
