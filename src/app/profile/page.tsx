'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useUserProgress } from '@/hooks/useUserProgress'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import ProgressBar from '@/components/ui/ProgressBar'
import { BADGES } from '@/data/badges'
import { CHARACTERS } from '@/data/characters'
import { getLevelProgress, getXPForLevel, getXPForNextLevel } from '@/utils/xp'

// Level label based on progression
function getRankLabel(level: number): string {
  if (level >= 15) return '伝説'
  if (level >= 10) return 'マスター'
  if (level >= 7) return '上級者'
  if (level >= 4) return 'エクスプローラー'
  return '初心者'
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-1">
      <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
      <span className="text-xs font-bold text-gray-400 tracking-wide">{children}</span>
      <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
    </div>
  )
}

// ─── Weekly graph ───────────────────────────────────────────
function WeeklyGraph({ lessonHistory }: { lessonHistory: { date: string; correct: number; total: number; xpGained: number }[] }) {
  const today = new Date()
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })

  const dayData = days.map((date) => {
    const sessions = lessonHistory.filter((h) => h.date === date)
    if (sessions.length === 0) return { date, accuracy: 0, studied: false, xp: 0 }
    const correct = sessions.reduce((s, h) => s + h.correct, 0)
    const total = sessions.reduce((s, h) => s + h.total, 0)
    const xp = sessions.reduce((s, h) => s + h.xpGained, 0)
    return { date, accuracy: total > 0 ? correct / total : 0, studied: true, xp }
  })

  const hasAnyData = dayData.some((d) => d.studied)
  const DAY_LABELS = ['月', '火', '水', '木', '金', '土', '日']
  const todayStr = today.toISOString().split('T')[0]

  if (!hasAnyData) {
    return (
      <div className="flex flex-col items-center justify-center h-24 text-gray-400 gap-1">
        <span className="text-2xl">📊</span>
        <p className="text-xs">まだデータがありません</p>
        <p className="text-xs">レッスンを始めると記録されます</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-1 h-20 mb-1">
        {dayData.map((d) => {
          const dayOfWeek = new Date(d.date).getDay()
          const label = DAY_LABELS[(dayOfWeek + 6) % 7]
          const isToday = d.date === todayStr
          const height = d.studied ? Math.max(10, Math.round(d.accuracy * 100)) : 6
          return (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col items-center justify-end" style={{ height: 64 }}>
                <div
                  className={`w-full rounded-t-lg transition-all duration-700 ${
                    d.studied
                      ? d.accuracy >= 0.9 ? 'bg-green-500'
                        : d.accuracy >= 0.7 ? 'bg-luna-DEFAULT'
                        : 'bg-orange-400'
                      : 'bg-gray-200 dark:bg-gray-700'
                  } ${isToday ? 'ring-2 ring-offset-1 ring-luna-DEFAULT' : ''}`}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className={`text-[10px] font-medium ${isToday ? 'text-luna-DEFAULT font-bold' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
          )
        })}
      </div>
      <div className="flex justify-between text-[10px] text-gray-400 mt-2">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 inline-block" />90%↑</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-luna-DEFAULT inline-block" />70%↑</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-400 inline-block" />〜70%</span>
      </div>
    </div>
  )
}

// ─── Weekly ranking ─────────────────────────────────────────
function WeeklyRanking({ progress }: { progress: ReturnType<typeof useUserProgress>['progress'] }) {
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 6)
  const weekAgoStr = weekAgo.toISOString().split('T')[0]

  const weeklyXP = progress.lessonHistory
    .filter((h) => h.date >= weekAgoStr)
    .reduce((s, h) => s + h.xpGained, 0)

  const avgPerLesson = progress.completedLessons > 0 ? progress.xp / progress.completedLessons : 60
  const weekSeed = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000))
  const ryuuBase = Math.round(avgPerLesson * 3.2)
  const ryuuVariance = ((weekSeed * 7 + 13) % 40) - 20
  const ryuuXP = Math.max(40, ryuuBase + ryuuVariance)

  const userRank = weeklyXP >= ryuuXP ? 1 : 2
  const maxXP = Math.max(weeklyXP, ryuuXP, 1)

  const entries = [
    { name: 'リュウ', charId: 'ryuu', xp: ryuuXP, rank: weeklyXP >= ryuuXP ? 2 : 1 },
    { name: 'あなた', charId: progress.favoriteCharacter, xp: weeklyXP, rank: userRank },
  ].sort((a, b) => b.xp - a.xp)

  return (
    <div className="space-y-2">
      {entries.map((e, i) => (
        <div key={e.name} className={`flex items-center gap-3 p-3 rounded-xl ${i === 0 ? 'bg-stella-light dark:bg-gray-700' : 'bg-gray-50 dark:bg-gray-800'}`}>
          <span className="text-base font-black w-5">{i === 0 ? '🥇' : '🥈'}</span>
          <CharacterAvatar characterId={e.charId} emotion={i === 0 ? 'proud' : 'default'} size={32} />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-gray-700 dark:text-gray-200">{e.name}</span>
              <span className="font-black text-luna-DEFAULT">{e.xp} XP</span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-200 dark:bg-gray-600 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${i === 0 ? 'bg-stella-DEFAULT' : 'bg-luna-DEFAULT'}`}
                style={{ width: `${(e.xp / maxXP) * 100}%` }}
              />
            </div>
          </div>
        </div>
      ))}
      <p className="text-xs text-gray-400 text-center pt-1">今週（直近7日間）の獲得XP</p>
    </div>
  )
}

// ─── Main page ──────────────────────────────────────────────
export default function ProfilePage() {
  const { progress, setFavoriteCharacter, buyStreakFreeze, resetProgress, FREEZE_COST } = useUserProgress()
  const [showReset, setShowReset] = useState(false)
  const [freezeBuyMsg, setFreezeBuyMsg] = useState('')

  const accuracy = progress.totalAnswered > 0
    ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
    : 0

  const levelPct = getLevelProgress(progress.xp)
  const levelXPCurrent = getXPForLevel(progress.level)
  const levelXPNext = getXPForNextLevel(progress.level)

  const earnedBadges = BADGES.filter((b) => progress.badges.includes(b.id))
  const lockedBadges = BADGES.filter((b) => !progress.badges.includes(b.id))

  const handleBuyFreeze = () => {
    const ok = buyStreakFreeze()
    setFreezeBuyMsg(ok ? '❄️ フリーズを1個入手しました！' : `XPが足りません（必要: ${FREEZE_COST} XP）`)
    setTimeout(() => setFreezeBuyMsg(''), 2500)
  }

  return (
    <div className="px-4 pt-6 pb-8 space-y-4">
      <h1 className="text-2xl font-black text-gray-800 dark:text-white">プロフィール</h1>

      {/* Main stats card */}
      <div className="lesson-card p-5">
        <div className="flex items-center gap-4 mb-4">
          <CharacterAvatar characterId={progress.favoriteCharacter} emotion="happy" size={72} animate />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-black text-luna-DEFAULT">Lv.{progress.level}</span>
              <span className="text-xs bg-luna-light text-luna-dark px-2 py-0.5 rounded-full font-bold">
                {getRankLabel(progress.level)}
              </span>
            </div>
            <div className="text-xs text-gray-500 mb-2">
              {progress.xp - levelXPCurrent} / {levelXPNext - levelXPCurrent} XP
            </div>
            <ProgressBar value={levelPct} color="#7C3AED" height={8} />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: '総XP', value: progress.xp, emoji: '✨' },
            { label: '連続', value: `${progress.streak}日`, emoji: '🔥' },
            { label: '正答率', value: `${accuracy}%`, emoji: '🎯' },
            { label: 'レッスン', value: progress.completedLessons, emoji: '📚' },
          ].map((s) => (
            <div key={s.label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-2">
              <div className="text-lg">{s.emoji}</div>
              <div className="font-black text-sm text-gray-800 dark:text-white">{s.value}</div>
              <div className="text-[10px] text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Streak Freeze */}
      <div className="lesson-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200">❄️ ストリークフリーズ</h3>
              {progress.streakFreezes > 0 && (
                <span className="bg-blue-100 text-blue-700 text-xs font-black px-2 py-0.5 rounded-full">
                  ×{progress.streakFreezes}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400">1日サボってもストリークを守る盾</p>
          </div>
          <button
            onClick={handleBuyFreeze}
            disabled={progress.xp < FREEZE_COST}
            className="px-3 py-2 rounded-xl bg-blue-500 disabled:bg-gray-200 disabled:text-gray-400 text-white text-xs font-bold active:scale-95 transition-all flex-shrink-0"
          >
            購入 {FREEZE_COST}XP
          </button>
        </div>
        {freezeBuyMsg && (
          <p className={`text-xs font-medium mt-2 ${freezeBuyMsg.startsWith('❄️') ? 'text-blue-600' : 'text-red-500'}`}>
            {freezeBuyMsg}
          </p>
        )}
      </div>

      {/* Weekly: graph + ranking in one card */}
      <SectionLabel>今週の学習</SectionLabel>
      <div className="lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-4">正答率グラフ</h3>
        <WeeklyGraph lessonHistory={progress.lessonHistory} />
        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700">
          <h4 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">🏆 XPランキング</h4>
          <WeeklyRanking progress={progress} />
        </div>
      </div>

      {/* Characters: favorite + bond levels in one card */}
      <SectionLabel>キャラクター</SectionLabel>
      <div className="lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">お気に入り</h3>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {CHARACTERS.filter((c) => progress.unlockedCharacters.includes(c.id)).map((c) => (
            <button
              key={c.id}
              onClick={() => setFavoriteCharacter(c.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                progress.favoriteCharacter === c.id
                  ? 'bg-luna-light border-2 border-luna-DEFAULT'
                  : 'bg-gray-50 dark:bg-gray-800 border-2 border-transparent'
              }`}
            >
              <CharacterAvatar
                characterId={c.id}
                emotion={progress.favoriteCharacter === c.id ? 'happy' : 'default'}
                size={44}
              />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{c.nameJp}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <h4 className="font-bold text-xs text-gray-500 dark:text-gray-400 mb-3">キャラクターの絆</h4>
          <div className="space-y-3">
            {CHARACTERS.filter((c) => progress.unlockedCharacters.includes(c.id)).map((c) => {
              const affinity = progress.characterAffinity[c.id] ?? 0
              // Bond level 0–5: every 10 affinity points = 1 level
              const bondLevel = Math.min(5, Math.floor(affinity / 10))
              const bondPct = bondLevel >= 5 ? 100 : ((affinity % 10) / 10) * 100
              const stars = '★'.repeat(bondLevel) + '☆'.repeat(5 - bondLevel)
              return (
                <div key={c.id} className="flex items-center gap-3">
                  <CharacterAvatar characterId={c.id} size={28} />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="font-medium text-gray-700 dark:text-gray-200 truncate">{c.nameJp}</span>
                      <span className="text-gray-400 tracking-tight flex-shrink-0">{stars}</span>
                    </div>
                    <ProgressBar value={bondPct} color={c.color} height={4} />
                  </div>
                </div>
              )
            })}
          </div>
          <p className="text-xs text-gray-400 mt-3">レッスンで登場すると絆が深まります</p>
        </div>
      </div>

      {/* Badges */}
      <SectionLabel>実績</SectionLabel>
      <div className="lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">
          バッジ ({earnedBadges.length}/{BADGES.length})
        </h3>
        {earnedBadges.length === 0 ? (
          <p className="text-sm text-gray-400">まだバッジがありません。レッスンを頑張ろう！</p>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            {earnedBadges.map((b) => (
              <div key={b.id} className="flex flex-col items-center gap-1">
                <div className="w-14 h-14 rounded-full bg-stella-light border-2 border-stella-DEFAULT flex items-center justify-center text-2xl">
                  {b.icon}
                </div>
                <span className="text-xs text-center text-gray-600 dark:text-gray-300 leading-tight">{b.nameJp}</span>
              </div>
            ))}
          </div>
        )}
        {lockedBadges.length > 0 && (
          <div className="mt-3">
            <p className="text-xs text-gray-400 mb-2">未獲得</p>
            <div className="grid grid-cols-4 gap-3">
              {lockedBadges.slice(0, 4).map((b) => (
                <div key={b.id} className="flex flex-col items-center gap-1 opacity-40">
                  <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-2xl grayscale">
                    {b.icon}
                  </div>
                  <span className="text-xs text-center text-gray-400 leading-tight">{b.nameJp}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lesson history */}
      {progress.lessonHistory.length > 0 && (
        <div className="lesson-card p-4">
          <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">学習履歴（直近5回）</h3>
          <div className="space-y-2">
            {progress.lessonHistory.slice(0, 5).map((h, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span className="text-gray-400 text-xs flex-shrink-0 w-20">{h.date}</span>
                <span className="font-bold text-gray-700 dark:text-gray-200 w-12 text-center flex-shrink-0">
                  {h.correct}/{h.total}
                </span>
                <span className="text-luna-DEFAULT font-bold text-xs flex-shrink-0">+{h.xpGained}XP</span>
                <div className="flex-1 min-w-0">
                  <ProgressBar value={Math.round((h.correct / h.total) * 100)} color="#7C3AED" height={5} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Character encyclopedia link */}
      <Link href="/characters">
        <div className="lesson-card p-4 flex items-center justify-between active:scale-95 transition-transform cursor-pointer">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✨</span>
            <div>
              <p className="font-bold text-sm text-gray-700 dark:text-gray-200">キャラクター図鑑</p>
              <p className="text-xs text-gray-500">{progress.unlockedCharacters.length}/7体解放済み</p>
            </div>
          </div>
          <span className="text-gray-400">→</span>
        </div>
      </Link>

      {/* Reset */}
      <div className="pt-2 pb-4">
        {!showReset ? (
          <button onClick={() => setShowReset(true)} className="text-xs text-gray-400 hover:text-red-400 transition-colors">
            データをリセット
          </button>
        ) : (
          <div className="lesson-card p-4 border-2 border-red-200">
            <p className="text-sm text-red-600 font-bold mb-3">本当にリセットしますか？</p>
            <div className="flex gap-3">
              <button
                onClick={() => { resetProgress(); setShowReset(false) }}
                className="flex-1 py-2 rounded-xl bg-red-500 text-white text-sm font-bold"
              >
                リセット
              </button>
              <button
                onClick={() => setShowReset(false)}
                className="flex-1 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-bold"
              >
                キャンセル
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
