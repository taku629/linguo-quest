'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { QUESTIONS } from '@/data/questions'
import { useSound } from '@/hooks/useSound'
import CharacterAvatar from '@/components/characters/CharacterAvatar'

const BATTLE_DURATION = 60
const BATTLE_QUESTIONS = 20

interface BattleQ {
  id: string
  prompt: string
  choices: string[]
  answer: string
}

function getBattleQuestions(): BattleQ[] {
  const mcqs = QUESTIONS.filter(
    q => q.questionType === 'multiple_choice' && q.choices && q.choices.length === 4
  )
  const shuffled = [...mcqs].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, BATTLE_QUESTIONS).map(q => ({
    id: q.id,
    prompt: q.prompt,
    choices: [...(q.choices ?? [])].sort(() => Math.random() - 0.5),
    answer: q.answer,
  }))
}

interface HighScore {
  score: number
  date: string
}

const HS_KEY = 'lingostar_battle_hs'

function getHighScores(): HighScore[] {
  try {
    return JSON.parse(localStorage.getItem(HS_KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveHighScore(score: number) {
  const scores = getHighScores()
  scores.push({ score, date: new Date().toLocaleDateString('ja-JP') })
  scores.sort((a, b) => b.score - a.score)
  localStorage.setItem(HS_KEY, JSON.stringify(scores.slice(0, 10)))
}

export default function BattlePage() {
  const router = useRouter()
  const { play } = useSound()
  const [phase, setPhase] = useState<'ready' | 'playing' | 'result'>('ready')
  const [questions, setQuestions] = useState<BattleQ[]>([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [timeLeft, setTimeLeft] = useState(BATTLE_DURATION)
  const [flash, setFlash] = useState<'correct' | 'wrong' | null>(null)
  const [highScores, setHighScores] = useState<HighScore[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const endBattle = useCallback((finalScore: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    saveHighScore(finalScore)
    setHighScores(getHighScores())
    setPhase('result')
    play('levelup')
  }, [play])

  useEffect(() => {
    setHighScores(getHighScores())
  }, [])

  const start = () => {
    const qs = getBattleQuestions()
    setQuestions(qs)
    setIdx(0)
    setScore(0)
    setCombo(0)
    setMaxCombo(0)
    setTimeLeft(BATTLE_DURATION)
    setPhase('playing')

    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setPhase('result')
          setScore(prev => {
            saveHighScore(prev)
            setHighScores(getHighScores())
            return prev
          })
          play('levelup')
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  const answer = (choice: string) => {
    if (phase !== 'playing') return
    const q = questions[idx]
    const correct = choice === q.answer

    let earnedPoints = 0
    if (correct) {
      const newCombo = combo + 1
      earnedPoints = 10 + (newCombo >= 3 ? 5 : 0)
      setScore(s => s + earnedPoints)
      setCombo(newCombo)
      setMaxCombo(m => Math.max(m, newCombo))
      setFlash('correct')
      play(newCombo >= 3 ? 'streak' : 'correct')
    } else {
      setCombo(0)
      setFlash('wrong')
      play('incorrect')
    }

    setTimeout(() => setFlash(null), 250)

    const nextIdx = idx + 1
    if (nextIdx >= questions.length) {
      // Use functional update to get latest score, then end
      setScore(prev => {
        const finalScore = prev + earnedPoints
        endBattle(finalScore)
        return finalScore
      })
    } else {
      setIdx(nextIdx)
    }
  }

  const timerPct = (timeLeft / BATTLE_DURATION) * 100
  const timerColor = timeLeft > 20 ? '#059669' : timeLeft > 10 ? '#D97706' : '#EF4444'

  if (phase === 'ready') {
    return (
      <div className="px-4 pt-6 pb-8 space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-400 text-xl">←</button>
          <h1 className="text-xl font-black text-gray-900 dark:text-white">⚡ スピードバトル</h1>
        </div>

        <div className="lesson-card p-6 text-center space-y-3">
          <CharacterAvatar characterId="ryuu" emotion="excited" size={100} animate />
          <h2 className="text-2xl font-black text-ryuu-DEFAULT">{BATTLE_DURATION}秒バトル</h2>
          <p className="text-gray-500 text-sm">
            制限時間内に4択問題を解こう！<br />
            3問連続正解でボーナスポイント🔥
          </p>
          <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
            <div className="bg-green-50 rounded-xl p-3">
              <p className="font-black text-green-600 text-xl">+10</p>
              <p className="text-gray-500 text-xs">正解ごとのポイント</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-3">
              <p className="font-black text-orange-500 text-xl">+5</p>
              <p className="text-gray-500 text-xs">3連続ボーナス</p>
            </div>
          </div>
        </div>

        {highScores.length > 0 && (
          <div className="lesson-card p-4">
            <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">🏆 ハイスコア</h3>
            <div className="space-y-2">
              {highScores.slice(0, 5).map((hs, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{i + 1}位</span>
                  <span className="font-black text-luna-DEFAULT">{hs.score}pt</span>
                  <span className="text-xs text-gray-400">{hs.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={start}
          className="w-full py-5 rounded-2xl font-black text-xl text-white shadow-lg active:scale-95 transition-all"
          style={{ background: 'linear-gradient(135deg, #0891B2, #0E7490)' }}
        >
          ⚡ バトル開始！
        </button>
      </div>
    )
  }

  if (phase === 'result') {
    const bestScore = highScores[0]?.score ?? 0
    const isNew = bestScore === score && highScores.filter(h => h.score === score).length === 1
    return (
      <div className="px-4 pt-8 pb-8 flex flex-col items-center text-center space-y-5 min-h-screen">
        <CharacterAvatar characterId="ryuu" emotion={score >= 100 ? 'proud' : 'default'} size={100} animate />
        <div>
          <p className="text-sm text-gray-500">バトル結果</p>
          <h1 className="text-5xl font-black text-ryuu-DEFAULT mt-1">{score}</h1>
          <p className="text-gray-400 text-sm">ポイント</p>
          {isNew && <p className="text-stella-DEFAULT font-black mt-1">🌟 NEW HIGH SCORE!</p>}
        </div>
        <div className="grid grid-cols-2 gap-3 w-full">
          <div className="lesson-card p-4 text-center">
            <p className="text-2xl font-black text-orange-500">🔥 {maxCombo}</p>
            <p className="text-xs text-gray-500">最大コンボ</p>
          </div>
          <div className="lesson-card p-4 text-center">
            <p className="text-2xl font-black text-ryuu-DEFAULT">{Math.floor(score / 10)}</p>
            <p className="text-xs text-gray-500">正解数</p>
          </div>
        </div>

        <div className="lesson-card p-4 w-full">
          <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">🏆 ハイスコアTop5</h3>
          <div className="space-y-2">
            {highScores.slice(0, 5).map((hs, i) => (
              <div key={i} className={`flex items-center justify-between text-sm ${i === 0 ? 'text-stella-DEFAULT font-black' : ''}`}>
                <span>{i === 0 ? '👑' : `${i + 1}位`}</span>
                <span className={i === 0 ? 'text-stella-DEFAULT' : 'text-luna-DEFAULT'}>{hs.score}pt</span>
                <span className="text-xs text-gray-400">{hs.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 w-full">
          <button onClick={start}
            className="flex-1 py-4 rounded-2xl border-2 border-ryuu-DEFAULT text-ryuu-DEFAULT font-bold active:scale-95">
            もう一度
          </button>
          <button onClick={() => router.push('/')}
            className="flex-1 py-4 rounded-2xl font-bold text-white active:scale-95"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            ホームへ
          </button>
        </div>
      </div>
    )
  }

  const q = questions[idx]

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-150 ${
      flash === 'correct' ? 'bg-green-50' : flash === 'wrong' ? 'bg-red-50' : 'bg-white dark:bg-gray-900'
    }`}>
      {/* Timer bar */}
      <div className="w-full h-2 bg-gray-100 dark:bg-gray-700">
        <div
          className="h-2 transition-all duration-1000"
          style={{ width: `${timerPct}%`, backgroundColor: timerColor }}
        />
      </div>

      {/* HUD */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="text-2xl font-black" style={{ color: timerColor }}>
          {timeLeft}s
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-400">{idx + 1}/{questions.length}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">スコア</p>
          <p className="text-xl font-black text-luna-DEFAULT">{score}</p>
        </div>
      </div>

      {combo >= 3 && (
        <div className="mx-4 mb-2 px-4 py-2 rounded-xl bg-orange-100 text-orange-600 font-black text-sm text-center animate-pop">
          🔥 {combo}コンボ！ +5ボーナス
        </div>
      )}

      {/* Question */}
      <div className="mx-4 lesson-card p-5 mb-4">
        <p className="text-gray-800 dark:text-gray-100 font-medium text-base">{q.prompt}</p>
      </div>

      {/* Choices */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {q.choices.map((c, i) => (
          <button
            key={i}
            onClick={() => answer(c)}
            className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 font-medium text-sm text-gray-800 dark:text-gray-100 active:scale-95 transition-all hover:border-ryuu-DEFAULT"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
