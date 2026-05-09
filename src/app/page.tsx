'use client'
import { useMemo, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useUserProgress } from '@/hooks/useUserProgress'
import { useOnboarding } from '@/hooks/useOnboarding'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import CharacterBubble from '@/components/characters/CharacterBubble'
import ProgressBar from '@/components/ui/ProgressBar'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import { getLevel, getLevelProgress, getXPForNextLevel, getXPForLevel } from '@/utils/xp'
import { getDueReviews } from '@/utils/review'
import { BADGES } from '@/data/badges'

export default function HomePage() {
  const router = useRouter()
  const { progress, loaded } = useUserProgress()
  const { onboardingDone, loaded: obLoaded } = useOnboarding()

  useEffect(() => {
    if (obLoaded && !onboardingDone) {
      router.push('/onboarding')
    }
  }, [obLoaded, onboardingDone, router])

  const today = new Date().toISOString().split('T')[0]
  const studiedToday = progress.lastStudyDate === today
  const dueReviews = getDueReviews(progress.weakItems)
  const luna = getCharacter('luna')
  const mochi = getCharacter('mochi')

  const greeting = useMemo(() => {
    if (!loaded) return '読み込み中...'
    if (progress.streak === 0) return getRandomDialogue(luna, 'greeting')
    if (!studiedToday && progress.streak > 0) return `${progress.streak}日連続中！今日も忘れずに 🌙`
    if (studiedToday) return getRandomDialogue(luna, 'encouragement')
    return getRandomDialogue(luna, 'greeting')
  }, [loaded, progress.streak, studiedToday, luna])

  const mochiMsg = useMemo(() => {
    if (!loaded) return 'もち！'
    if (dueReviews.length > 0) return `復習が${dueReviews.length}個あるもち！`
    return getRandomDialogue(mochi, 'idle')
  }, [loaded, dueReviews.length, mochi])

  const levelXPCurrent = getXPForLevel(progress.level)
  const levelXPNext = getXPForNextLevel(progress.level)
  const levelPct = getLevelProgress(progress.xp)

  const recentBadges = BADGES.filter((b) => progress.badges.includes(b.id)).slice(-3)

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin text-4xl">⭐</div>
      </div>
    )
  }

  return (
    <div className="px-4 pt-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">
            LingoStar ⭐
          </h1>
          <p className="text-sm text-gray-500">毎日3分で英語を学ぼう</p>
        </div>
        <Link href="/profile">
          <div className="w-10 h-10 rounded-full bg-luna-light flex items-center justify-center text-luna-DEFAULT font-bold border-2 border-luna-DEFAULT">
            {progress.level}
          </div>
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="lesson-card p-3 text-center">
          <div className="text-2xl font-black text-orange-500">🔥 {progress.streak}</div>
          <div className="text-xs text-gray-500 mt-0.5">連続日数</div>
        </div>
        <div className="lesson-card p-3 text-center">
          <div className="text-2xl font-black text-luna-DEFAULT">✨ {progress.xp}</div>
          <div className="text-xs text-gray-500 mt-0.5">XP</div>
        </div>
        <div className="lesson-card p-3 text-center">
          <div className="text-2xl font-black text-atlas-DEFAULT">📚 {progress.completedLessons}</div>
          <div className="text-xs text-gray-500 mt-0.5">レッスン</div>
        </div>
      </div>

      {/* XP progress */}
      <div className="lesson-card p-4">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span className="font-bold text-luna-DEFAULT">Lv.{progress.level}</span>
          <span>{progress.xp - levelXPCurrent} / {levelXPNext - levelXPCurrent} XP</span>
          <span className="font-bold text-gray-400">Lv.{progress.level + 1}</span>
        </div>
        <ProgressBar value={levelPct} color="#7C3AED" height={12} />
      </div>

      {/* Character greeting */}
      <div className="lesson-card p-4">
        <CharacterBubble
          characterId="luna"
          message={greeting}
          emotion={studiedToday ? 'happy' : progress.streak > 3 ? 'excited' : 'default'}
          size={72}
        />
        {dueReviews.length > 0 && (
          <div className="mt-3 ml-20">
            <CharacterBubble
              characterId="mochi"
              message={mochiMsg}
              emotion="thinking"
              size={44}
            />
          </div>
        )}
      </div>

      {/* CTA Button */}
      <Link href="/lesson">
        <button className="w-full py-5 rounded-2xl font-black text-xl text-white shadow-lg shadow-luna-DEFAULT/30 active:scale-95 transition-all"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
          {studiedToday ? '🎯 もう1レッスン！' : '⚡ 今日のレッスンを始める'}
        </button>
      </Link>

      {/* Review card */}
      {dueReviews.length > 0 && (
        <Link href="/review">
          <div className="lesson-card p-4 border-2 border-dashed border-hana-DEFAULT cursor-pointer active:scale-95 transition-transform">
            <div className="flex items-center gap-3">
              <CharacterAvatar characterId="hana" emotion="thinking" size={52} />
              <div>
                <p className="font-bold text-hana-DEFAULT text-sm">復習しよう！</p>
                <p className="text-xs text-gray-500">{dueReviews.length}個の苦手問題が待っています</p>
              </div>
              <span className="ml-auto text-2xl">→</span>
            </div>
          </div>
        </Link>
      )}

      {/* Today's progress */}
      {studiedToday && (() => {
        const todayHistory = progress.lessonHistory.find(h => h.date === today)
        if (!todayHistory) return null
        return (
          <div className="lesson-card p-4">
            <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-3">今日の記録</h3>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div>
                <p className="text-xl font-black text-green-500">{todayHistory.correct}/{todayHistory.total}</p>
                <p className="text-xs text-gray-500">正解数</p>
              </div>
              <div>
                <p className="text-xl font-black text-luna-DEFAULT">+{todayHistory.xpGained}</p>
                <p className="text-xs text-gray-500">獲得XP</p>
              </div>
              <div>
                <p className="text-xl font-black text-orange-400">
                  {Math.round((todayHistory.correct / todayHistory.total) * 100)}%
                </p>
                <p className="text-xs text-gray-500">正答率</p>
              </div>
            </div>
          </div>
        )
      })()}

      {/* Recent badges */}
      {recentBadges.length > 0 && (
        <div className="lesson-card p-4">
          <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-2 text-sm">最近のバッジ</h3>
          <div className="flex gap-3">
            {recentBadges.map((b) => (
              <div key={b.id} className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-stella-light flex items-center justify-center text-2xl">
                  {b.icon}
                </div>
                <span className="text-xs text-gray-500">{b.nameJp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rival prompt */}
      {progress.completedLessons >= 2 && (
        <div className="lesson-card p-4">
          <div className="flex items-center gap-3">
            <CharacterAvatar characterId="ryuu" emotion={progress.streak >= 5 ? 'default' : 'sad'} size={52} />
            <p className="text-sm text-ryuu-DEFAULT font-medium">
              {progress.streak >= 5
                ? `${progress.streak}日連続か…認めてやる。`
                : 'オレは毎日続けてるぞ。追いついてこい。'}
            </p>
          </div>
        </div>
      )}

      {/* New features grid */}
      <div>
        <h3 className="font-bold text-gray-700 dark:text-gray-200 text-sm mb-3">もっと学ぶ</h3>
        <div className="grid grid-cols-3 gap-3">
          <Link href="/story">
            <div className="lesson-card p-3 text-center active:scale-95 transition-transform cursor-pointer">
              <div className="text-3xl mb-1">📖</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">ストーリー</p>
              <p className="text-xs text-gray-400 mt-0.5">VN風</p>
            </div>
          </Link>
          <Link href="/battle">
            <div className="lesson-card p-3 text-center active:scale-95 transition-transform cursor-pointer">
              <div className="text-3xl mb-1">⚡</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">バトル</p>
              <p className="text-xs text-gray-400 mt-0.5">60秒</p>
            </div>
          </Link>
          <Link href="/chat">
            <div className="lesson-card p-3 text-center active:scale-95 transition-transform cursor-pointer">
              <div className="text-3xl mb-1">💬</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">AI会話</p>
              <p className="text-xs text-gray-400 mt-0.5">添削付き</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
