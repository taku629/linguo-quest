'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import { QUESTIONS } from '@/data/questions'
import type { AnswerRecord, CharacterEmotion } from '@/types'

interface LessonResultData {
  xpGained: number
  newStreak: number
  correct: number
  total: number
  newBadges: { id: string; nameJp: string; icon: string }[]
  masteredItems: string[]
  freezeUsed?: boolean
}

function ConfettiBlast() {
  const colors = ['#7C3AED', '#F59E0B', '#DB2777', '#059669', '#0891B2', '#EF4444']
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 36 }).map((_, i) => (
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
  const [result, setResult] = useState<LessonResultData | null>(null)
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
  const accuracyPct = Math.round(accuracy * 100)
  const isPerfect = result.correct === result.total
  const isGood = accuracy >= 0.8
  const isPoor = accuracy < 0.5

  const getResultChar = (): { id: string; emotion: CharacterEmotion; msg: string } => {
    if (isPerfect) {
      return { id: 'stella', emotion: 'excited', msg: getRandomDialogue(getCharacter('stella'), 'correct') }
    }
    if (isGood) {
      return { id: 'pika', emotion: 'excited', msg: getRandomDialogue(getCharacter('pika'), 'correct') }
    }
    if (isPoor) {
      return { id: 'hana', emotion: 'sad', msg: getRandomDialogue(getCharacter('hana'), 'encouragement') }
    }
    return { id: 'luna', emotion: 'happy', msg: getRandomDialogue(getCharacter('luna'), 'encouragement') }
  }

  const { id: charId, emotion: charEmotion, msg: charMsg } = getResultChar()

  const wrongAnswers = answers
    .filter((a) => !a.isCorrect)
    .map((a) => QUESTIONS.find((q) => q.id === a.questionId))
    .filter(Boolean)

  const masteredQuestions = (result.masteredItems ?? [])
    .map((id) => QUESTIONS.find((q) => q.id === id))
    .filter(Boolean)

  const scoreColor = isPerfect
    ? 'from-stella-DEFAULT to-orange-400'
    : isGood ? 'from-luna-DEFAULT to-purple-500'
    : isPoor ? 'from-red-400 to-rose-500'
    : 'from-luna-DEFAULT to-violet-600'

  const scoreEmoji = isPerfect ? '🌟' : isGood ? '⭐' : isPoor ? '💪' : '✨'
  const scoreLabel = isPerfect ? '全問正解！完璧！' : isGood ? 'よくできました！' : isPoor ? '次はもっとできる！' : 'お疲れ様でした！'

  const hasCelebration = masteredQuestions.length > 0 || (result.newBadges?.length ?? 0) > 0

  return (
    <div className="px-4 pt-6 pb-10 space-y-4">
      {isPerfect && <ConfettiBlast />}

      {/* 1. Score */}
      <div className="lesson-card p-8 text-center">
        <div className={`w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-black text-white animate-bounce-in shadow-lg bg-gradient-to-br ${scoreColor}`}>
          {scoreEmoji}
        </div>
        <h1 className="text-3xl font-black text-gray-800 dark:text-white mb-1">
          {result.correct} / {result.total}
        </h1>
        <p className="text-gray-500 text-sm mb-3">{scoreLabel}</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-3 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                isPerfect ? 'bg-stella-DEFAULT' : isGood ? 'bg-luna-DEFAULT' : isPoor ? 'bg-red-400' : 'bg-luna-DEFAULT'
              }`}
              style={{ width: `${accuracyPct}%` }}
            />
          </div>
          <span className="text-sm font-black text-gray-600 dark:text-gray-300 w-10 text-right">{accuracyPct}%</span>
        </div>
      </div>

      {/* 2. XP & streak — freeze integrated into streak card */}
      <div className="grid grid-cols-2 gap-3">
        <div className="lesson-card p-4 text-center">
          <p className="text-3xl font-black text-luna-DEFAULT animate-pop">+{showXP}</p>
          <p className="text-xs text-gray-500 mt-1">獲得 XP</p>
        </div>
        <div className="lesson-card p-4 text-center">
          <p className="text-3xl font-black text-orange-500">🔥 {result.newStreak}</p>
          <p className="text-xs text-gray-500 mt-1">連続日数</p>
          {result.freezeUsed && (
            <p className="text-xs text-blue-500 font-medium mt-1.5">❄️ フリーズ使用</p>
          )}
        </div>
      </div>

      {/* 3. Celebration: mastered items + new badges */}
      {hasCelebration && (
        <div className="space-y-3">
          {masteredQuestions.length > 0 && (
            <div className="lesson-card p-4 border-2 border-green-300 bg-green-50 dark:bg-green-900/20">
              <h3 className="font-bold text-sm text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                <span className="animate-bounce-in text-xl">🎯</span>
                弱点克服！{masteredQuestions.length}問マスター
              </h3>
              <div className="space-y-2">
                {masteredQuestions.map((q) => q && (
                  <div key={q.id} className="flex items-center gap-2 p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                    <span className="text-green-600 font-bold text-sm">✓</span>
                    <p className="text-xs text-gray-700 dark:text-gray-200 leading-snug flex-1">
                      {q.prompt.length > 50 ? q.prompt.substring(0, 50) + '…' : q.prompt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.newBadges?.length > 0 && (
            <div className="lesson-card p-4">
              <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <span>🏆</span> 新バッジ獲得！
              </h3>
              <div className="flex gap-3 flex-wrap">
                {result.newBadges.map((b) => (
                  <div key={b.id} className="flex flex-col items-center gap-1 animate-bounce-in">
                    <div className="w-16 h-16 rounded-full bg-stella-light border-2 border-stella-DEFAULT flex items-center justify-center text-3xl shadow-sm">
                      {b.icon}
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-300 font-medium text-center">{b.nameJp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Character reaction */}
      <div className="lesson-card p-4 flex items-center gap-4">
        <CharacterAvatar characterId={charId} emotion={charEmotion} size={72} animate />
        <p className="text-sm text-gray-700 dark:text-gray-200 font-medium flex-1 leading-relaxed">{charMsg}</p>
      </div>

      {/* 5. Wrong answers */}
      {wrongAnswers.length > 0 && (
        <div className="lesson-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <CharacterAvatar characterId="hana" emotion="thinking" size={32} />
            <h3 className="font-bold text-sm text-hana-DEFAULT">間違えた問題</h3>
          </div>
          <div className="space-y-2">
            {wrongAnswers.map((q) => q && (
              <div key={q.id} className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
                <p className="text-xs text-gray-400 mb-0.5">{q.category}</p>
                <p className="text-sm text-gray-700 dark:text-gray-200 leading-snug">
                  {q.prompt.length > 55 ? q.prompt.substring(0, 55) + '…' : q.prompt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. CTAs */}
      <div className="space-y-3 pt-1">
        <Link href="/lesson">
          <button className="w-full py-5 rounded-2xl font-black text-xl text-white shadow-lg active:scale-95 transition-all"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)', boxShadow: '0 8px 24px rgba(124,58,237,0.3)' }}>
            ⚡ もう1レッスン！
          </button>
        </Link>
        <div className="flex gap-3">
          {wrongAnswers.length > 0 && (
            <Link href="/review" className="flex-1">
              <button className="w-full py-3 rounded-2xl border-2 border-hana-DEFAULT text-hana-DEFAULT font-bold active:scale-95 transition-all text-sm">
                📖 復習する
              </button>
            </Link>
          )}
          <Link href="/" className={wrongAnswers.length > 0 ? 'flex-1' : 'w-full block'}>
            <button className="w-full py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-300 font-bold active:scale-95 transition-all text-sm">
              🏠 ホームへ
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
