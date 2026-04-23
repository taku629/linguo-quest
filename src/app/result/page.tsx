'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import { QUESTIONS } from '@/data/questions'
import type { AnswerRecord, CharacterEmotion } from '@/types'

interface LessonResult {
  xpGained: number
  newStreak: number
  correct: number
  total: number
  newBadges: { id: string; nameJp: string; icon: string }[]
}

function ConfettiBlast() {
  const colors = ['#7C3AED', '#F59E0B', '#DB2777', '#059669', '#0891B2', '#EF4444']
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="confetti" style={{
          left: `${Math.random() * 100}%`,
          top: `-${Math.random() * 20}px`,
          backgroundColor: colors[i % colors.length],
          animationDelay: `${Math.random() * 0.8}s`,
          animationDuration: `${1 + Math.random() * 0.8}s`,
          width: `${6 + Math.random() * 10}px`,
          height: `${6 + Math.random() * 10}px`,
          borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        }} />
      ))}
    </div>
  )
}

export default function ResultPage() {
  const [result, setResult] = useState<LessonResult | null>(null)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [showXP, setShowXP] = useState(0)

  useEffect(() => {
    try {
      const r = sessionStorage.getItem('lessonResult')
      const a = sessionStorage.getItem('lessonAnswers')
      if (r) setResult(JSON.parse(r))
      if (a) setAnswers(JSON.parse(a))
    } catch {}
  }, [])

  useEffect(() => {
    if (!result) return
    let current = 0
    const target = result.xpGained
    const step = Math.max(1, Math.floor(target / 30))
    const timer = setInterval(() => {
      current = Math.min(current + step, target)
      setShowXP(current)
      if (current >= target) clearInterval(timer)
    }, 40)
    return () => clearInterval(timer)
  }, [result])

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Link href="/" className="text-luna-DEFAULT font-bold">ホームに戻る</Link>
      </div>
    )
  }

  const accuracy = result.total > 0 ? result.correct / result.total : 0
  const isPerfect = result.correct === result.total
  const isGood = accuracy >= 0.8
  const isPoor = accuracy < 0.5

  // Choose character reaction
  const getResultChar = (): { id: string; emotion: CharacterEmotion; msg: string } => {
    if (isPerfect) {
      const stella = getCharacter('stella')
      return { id: 'stella', emotion: 'excited', msg: getRandomDialogue(stella, 'correct') }
    }
    if (isGood) {
      const pika = getCharacter('pika')
      return { id: 'pika', emotion: 'excited', msg: getRandomDialogue(pika, 'correct') }
    }
    if (isPoor) {
      const hana = getCharacter('hana')
      return { id: 'hana', emotion: 'sad', msg: getRandomDialogue(hana, 'encouragement') }
    }
    const luna = getCharacter('luna')
    return { id: 'luna', emotion: 'happy', msg: getRandomDialogue(luna, 'encouragement') }
  }

  const { id: charId, emotion: charEmotion, msg: charMsg } = getResultChar()

  const wrongAnswers = answers
    .filter((a) => !a.isCorrect)
    .map((a) => QUESTIONS.find((q) => q.id === a.questionId))
    .filter(Boolean)

  return (
    <div className="px-4 pt-6 pb-8 space-y-5">
      {isPerfect && <ConfettiBlast />}

      {/* Score circle */}
      <div className="lesson-card p-8 text-center">
        <div
          className={`w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-black text-white animate-bounce-in shadow-lg ${
            isPerfect ? 'bg-gradient-to-br from-stella-DEFAULT to-orange-400' :
            isGood ? 'bg-gradient-to-br from-luna-DEFAULT to-purple-500' :
            isPoor ? 'bg-gradient-to-br from-red-400 to-rose-500' :
            'bg-gradient-to-br from-luna-DEFAULT to-violet-600'
          }`}
        >
          {isPerfect ? '🌟' : isGood ? '⭐' : isPoor ? '💪' : '✨'}
        </div>
        <h1 className="text-3xl font-black text-gray-800 dark:text-white mb-1">
          {result.correct} / {result.total}
        </h1>
        <p className="text-gray-500 text-sm">
          {isPerfect ? '全問正解！完璧です！' :
           isGood ? 'よくできました！' :
           isPoor ? '次は頑張ろう！' : 'お疲れ様でした！'}
        </p>
      </div>

      {/* Character reaction */}
      <div className="lesson-card p-4 flex items-center gap-4">
        <CharacterAvatar characterId={charId} emotion={charEmotion} size={72} animate />
        <p className="text-sm text-gray-700 dark:text-gray-200 font-medium flex-1">{charMsg}</p>
      </div>

      {/* XP & streak */}
      <div className="grid grid-cols-2 gap-3">
        <div className="lesson-card p-4 text-center">
          <p className="text-3xl font-black text-luna-DEFAULT animate-pop">+{showXP}</p>
          <p className="text-xs text-gray-500 mt-1">獲得 XP</p>
        </div>
        <div className="lesson-card p-4 text-center">
          <p className="text-3xl font-black text-orange-500">🔥 {result.newStreak}</p>
          <p className="text-xs text-gray-500 mt-1">連続日数</p>
        </div>
      </div>

      {/* New badges */}
      {result.newBadges?.length > 0 && (
        <div className="lesson-card p-4">
          <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">🏆 新バッジ獲得！</h3>
          <div className="flex gap-3 flex-wrap">
            {result.newBadges.map((b) => (
              <div key={b.id} className="flex flex-col items-center gap-1 animate-bounce-in">
                <div className="w-14 h-14 rounded-full bg-stella-light border-2 border-stella-DEFAULT flex items-center justify-center text-2xl">
                  {b.icon}
                </div>
                <span className="text-xs text-gray-600 font-medium">{b.nameJp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Wrong answers */}
      {wrongAnswers.length > 0 && (
        <div className="lesson-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <CharacterAvatar characterId="hana" emotion="thinking" size={36} />
            <h3 className="font-bold text-sm text-hana-DEFAULT">間違えた問題</h3>
          </div>
          <div className="space-y-2">
            {wrongAnswers.map((q) => q && (
              <div key={q.id} className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100">
                <p className="text-xs text-gray-500">{q.category}</p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{q.prompt.substring(0, 60)}…</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        {wrongAnswers.length > 0 && (
          <Link href="/review" className="flex-1">
            <button className="w-full py-4 rounded-2xl border-2 border-hana-DEFAULT text-hana-DEFAULT font-bold active:scale-95 transition-all">
              📖 復習する
            </button>
          </Link>
        )}
        <Link href="/" className="flex-1">
          <button
            className="w-full py-4 rounded-2xl font-bold text-white active:scale-95 transition-all"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
          >
            🏠 ホームへ
          </button>
        </Link>
      </div>
    </div>
  )
}
