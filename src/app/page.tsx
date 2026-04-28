'use client'
import { useMemo } from 'react'
import Link from 'next/link'
import { useUserProgress } from '@/hooks/useUserProgress'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import CharacterBubble from '@/components/characters/CharacterBubble'
import ProgressBar from '@/components/ui/ProgressBar'
import { getCharacter, getRandomDialogue } from '@/data/characters'
import { getLevelProgress, getXPForNextLevel, getXPForLevel } from '@/utils/xp'
import { getDueReviews } from '@/utils/review'
import { BADGES } from '@/data/badges'
import type { UserProgress } from '@/types'

// Returns the locked badge the user is closest to earning
function getNextBadge(progress: UserProgress) {
  // Heuristic progress hints for specific badge types
  const hints: Array<{ id: string; label: string; current: number; target: number }> = [
    { id: 'streak_3', label: '3日連続', current: progress.streak, target: 3 },
    { id: 'streak_7', label: '7日連続', current: progress.streak, target: 7 },
    { id: 'streak_30', label: '30日連続', current: progress.streak, target: 30 },
    { id: 'xp_100', label: 'XP 100', current: progress.xp, target: 100 },
    { id: 'xp_500', label: 'XP 500', current: progress.xp, target: 500 },
    { id: 'xp_1000', label: 'XP 1000', current: progress.xp, target: 1000 },
    { id: 'lessons_5', label: '5回レッスン', current: progress.completedLessons, target: 5 },
    { id: 'lessons_10', label: '10回レッスン', current: progress.completedLessons, target: 10 },
  ]

  const locked = hints.filter(
    (h) => !progress.badges.includes(h.id) && h.current < h.target
  )
  if (locked.length === 0) return null

  // Find the badge we're closest to (highest completion ratio)
  locked.sort((a, b) => b.current / b.target - a.current / a.target)
  const closest = locked[0]
  const badge = BADGES.find((b) => b.id === closest.id)
  if (!badge) return null

  return { badge, current: closest.current, target: closest.target, label: closest.label }
}

export default function HomePage() {
  const { progress, loaded } = useUserProgress()

  const today = new Date().toISOString().split('T')[0]
  const studiedToday = progress.lastStudyDate === today
  const streakAtRisk = !studiedToday && progress.streak > 0
  const dueReviews = getDueReviews(progress.weakItems)
  const luna = getCharacter('luna')
  const mochi = getCharacter('mochi')

  const greeting = useMemo(() => {
    if (!loaded) return '読み込み中...'
    if (streakAtRisk) return `⚠️ ${progress.streak}日連続中！今日も続けよう！`
    if (studiedToday) return getRandomDialogue(luna, 'encouragement')
    if (progress.streak === 0) return getRandomDialogue(luna, 'greeting')
    return getRandomDialogue(luna, 'greeting')
  }, [loaded, progress.streak, studiedToday, streakAtRisk, luna])

  const mochiMsg = useMemo(() => {
    if (!loaded) return 'もち！'
    if (dueReviews.length > 0) return `復習が${dueReviews.length}個あるもち！`
    return getRandomDialogue(mochi, 'idle')
  }, [loaded, dueReviews.length, mochi])

  const levelXPCurrent = getXPForLevel(progress.level)
  const levelXPNext = getXPForNextLevel(progress.level)
  const levelPct = getLevelProgress(progress.xp)

  const recentBadges = BADGES.filter((b) => progress.badges.includes(b.id)).slice(-3)
  const nextBadgeInfo = loaded ? getNextBadge(progress) : null

  const lunaEmotion = studiedToday ? 'happy' : streakAtRisk ? 'thinking' : progress.streak > 3 ? 'excited' : 'default'

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin text-4xl">⭐</div>
      </div>
    )
  }

  return (
    <div className="px-4 pt-6 pb-2 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">LingoStar ⭐</h1>
          <p className="text-sm text-gray-400">毎日3分で英語を学ぼう</p>
        </div>
        <Link href="/profile">
          <div className="w-11 h-11 rounded-full bg-luna-light flex items-center justify-center text-luna-DEFAULT font-black border-2 border-luna-DEFAULT text-sm shadow-sm active:scale-95 transition-transform">
            Lv{progress.level}
          </div>
        </Link>
      </div>

      {/* Stats row — streak card glows orange if at risk */}
      <div className="grid grid-cols-3 gap-3">
        <div className={`lesson-card p-3 text-center transition-all ${streakAtRisk ? 'streak-urgent' : ''}`}>
          <div className="text-2xl font-black text-orange-500">
            🔥 {progress.streak}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">連続日数</div>
          {streakAtRisk && (
            <div className="text-xs text-orange-500 font-bold mt-0.5 animate-pulse">危機！</div>
          )}
          {progress.streakFreezes > 0 && (
            <div className="text-xs text-blue-500 mt-0.5">❄️×{progress.streakFreezes}</div>
          )}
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

      {/* Level progress */}
      <div className="lesson-card p-4">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span className="font-bold text-luna-DEFAULT">Lv.{progress.level}</span>
          <span>{progress.xp - levelXPCurrent} / {levelXPNext - levelXPCurrent} XP</span>
          <span className="font-bold text-gray-400">Lv.{progress.level + 1}</span>
        </div>
        <ProgressBar value={levelPct} color="#7C3AED" height={12} />

        {/* Next badge hint */}
        {nextBadgeInfo && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-base">{nextBadgeInfo.badge.icon}</span>
            <div className="flex-1">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{nextBadgeInfo.badge.nameJp}まで</span>
                <span>{nextBadgeInfo.current}/{nextBadgeInfo.target}</span>
              </div>
              <ProgressBar
                value={(nextBadgeInfo.current / nextBadgeInfo.target) * 100}
                color="#F59E0B"
                height={6}
              />
            </div>
          </div>
        )}
      </div>

      {/* Character greeting */}
      <div className="lesson-card p-4">
        <CharacterBubble
          characterId="luna"
          message={greeting}
          emotion={lunaEmotion}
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

      {/* Main CTA */}
      <div className="flex gap-3">
        <Link href="/lesson" className="flex-1">
          <button
            className="w-full py-5 rounded-2xl font-black text-xl text-white shadow-lg active:scale-95 transition-all"
            style={{
              background: streakAtRisk
                ? 'linear-gradient(135deg, #F97316, #EA580C)'
                : 'linear-gradient(135deg, #7C3AED, #5B21B6)',
              boxShadow: streakAtRisk
                ? '0 8px 24px rgba(249, 115, 22, 0.35)'
                : '0 8px 24px rgba(124, 58, 237, 0.3)',
            }}
          >
            {studiedToday ? '🎯 もう1レッスン！' : streakAtRisk ? '🔥 ストリークを守ろう！' : '⚡ レッスン開始'}
          </button>
        </Link>
        <Link href="/lesson/select">
          <button
            className="py-5 px-4 rounded-2xl font-bold text-luna-DEFAULT bg-luna-light border-2 border-luna-DEFAULT/30 active:scale-95 transition-all shadow-sm text-sm whitespace-nowrap"
          >
            📚 カテゴリ
          </button>
        </Link>
      </div>

      {/* Review card */}
      {dueReviews.length > 0 && (
        <Link href="/review">
          <div className="lesson-card p-4 border-2 border-dashed border-hana-DEFAULT cursor-pointer active:scale-95 transition-transform">
            <div className="flex items-center gap-3">
              <CharacterAvatar characterId="hana" emotion="thinking" size={48} />
              <div className="flex-1">
                <p className="font-bold text-hana-DEFAULT text-sm">復習しよう！</p>
                <p className="text-xs text-gray-500">{dueReviews.length}個の苦手問題が待っています</p>
              </div>
              <span className="text-gray-400 text-lg">→</span>
            </div>
          </div>
        </Link>
      )}

      {/* Today's record */}
      {studiedToday && (() => {
        const todayHistory = progress.lessonHistory.find(h => h.date === today)
        if (!todayHistory) return null
        const acc = Math.round((todayHistory.correct / todayHistory.total) * 100)
        return (
          <div className="lesson-card p-4">
            <h3 className="font-bold text-gray-600 dark:text-gray-300 mb-3 text-sm">今日の記録</h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-xl font-black text-green-500">{todayHistory.correct}/{todayHistory.total}</p>
                <p className="text-xs text-gray-400">正解数</p>
              </div>
              <div>
                <p className="text-xl font-black text-luna-DEFAULT">+{todayHistory.xpGained}</p>
                <p className="text-xs text-gray-400">獲得XP</p>
              </div>
              <div>
                <p className="text-xl font-black text-orange-400">{acc}%</p>
                <p className="text-xs text-gray-400">正答率</p>
              </div>
            </div>
          </div>
        )
      })()}

      {/* Recent badges */}
      {recentBadges.length > 0 && (
        <div className="lesson-card p-4">
          <h3 className="font-bold text-gray-600 dark:text-gray-300 mb-2 text-sm">最近のバッジ</h3>
          <div className="flex gap-3">
            {recentBadges.map((b) => (
              <div key={b.id} className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-stella-light flex items-center justify-center text-xl border border-stella-DEFAULT/30">
                  {b.icon}
                </div>
                <span className="text-xs text-gray-500">{b.nameJp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rival Ryuu card (appears after 2+ lessons) */}
      {progress.completedLessons >= 2 && (
        <div className="lesson-card p-4">
          <div className="flex items-center gap-3">
            <CharacterAvatar
              characterId="ryuu"
              emotion={progress.streak >= 5 ? 'happy' : 'default'}
              size={48}
            />
            <p className="text-sm text-ryuu-DEFAULT font-medium leading-snug flex-1">
              {progress.streak >= 7
                ? `${progress.streak}日連続か…本気を見せてやる。`
                : progress.streak >= 5
                ? `${progress.streak}日連続。認めてやる。`
                : 'オレは毎日続けてるぞ。追いついてこい。'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
