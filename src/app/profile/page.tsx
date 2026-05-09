'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useUserProgress } from '@/hooks/useUserProgress'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import ProgressBar from '@/components/ui/ProgressBar'
import { BADGES } from '@/data/badges'
import { CHARACTERS } from '@/data/characters'
import { getLevelProgress, getXPForLevel, getXPForNextLevel } from '@/utils/xp'

export default function ProfilePage() {
  const { progress, setFavoriteCharacter, resetProgress } = useUserProgress()
  const [showReset, setShowReset] = useState(false)

  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0

  const levelPct = getLevelProgress(progress.xp)
  const levelXPCurrent = getXPForLevel(progress.level)
  const levelXPNext = getXPForNextLevel(progress.level)

  const earnedBadges = BADGES.filter((b) => progress.badges.includes(b.id))
  const lockedBadges = BADGES.filter((b) => !progress.badges.includes(b.id))

  return (
    <div className="px-4 pt-6 pb-8 space-y-5">
      <h1 className="text-2xl font-black text-gray-800 dark:text-white">プロフィール</h1>

      {/* Main card */}
      <div className="lesson-card p-5">
        <div className="flex items-center gap-4 mb-4">
          <CharacterAvatar
            characterId={progress.favoriteCharacter}
            emotion="happy"
            size={72}
            animate
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-black text-luna-DEFAULT">Lv.{progress.level}</span>
              <span className="text-xs bg-luna-light text-luna-dark px-2 py-0.5 rounded-full font-bold">
                Explorer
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
              <div className="text-xs text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Favorite character */}
      <div className="lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">お気に入りキャラ</h3>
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
              <CharacterAvatar characterId={c.id} emotion={progress.favoriteCharacter === c.id ? 'happy' : 'default'} size={44} />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{c.nameJp}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Badges earned */}
      <div className="lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">
          獲得バッジ ({earnedBadges.length}/{BADGES.length})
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

      {/* Recent history */}
      {progress.lessonHistory.length > 0 && (
        <div className="lesson-card p-4">
          <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">学習履歴（直近5回）</h3>
          <div className="space-y-2">
            {progress.lessonHistory.slice(0, 5).map((h, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-gray-500 text-xs">{h.date}</span>
                <span className="font-bold text-gray-700 dark:text-gray-200">{h.correct}/{h.total}</span>
                <span className="text-luna-DEFAULT font-bold">+{h.xpGained} XP</span>
                <div className="w-20">
                  <ProgressBar value={Math.round((h.correct / h.total) * 100)} color="#7C3AED" height={6} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Character affinity */}
      <div className="lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">キャラクター好感度</h3>
        <div className="space-y-3">
          {CHARACTERS.filter(c => progress.unlockedCharacters.includes(c.id)).map(c => {
            const affinity = progress.characterAffinity[c.id] ?? 0
            const hearts = affinity >= 80 ? '💜💜💜' : affinity >= 50 ? '💜💜🤍' : affinity >= 20 ? '💜🤍🤍' : '🤍🤍🤍'
            return (
              <div key={c.id} className="flex items-center gap-3">
                <CharacterAvatar characterId={c.id} emotion={affinity >= 50 ? 'happy' : 'default'} size={36} />
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-300">{c.nameJp}</span>
                    <span className="text-xs">{hearts}</span>
                  </div>
                  <ProgressBar value={affinity} color={c.color} height={6} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Character unlock link */}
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
      <div className="pt-4">
        {!showReset ? (
          <button onClick={() => setShowReset(true)} className="text-xs text-gray-400 hover:text-red-400 transition-colors">
            データをリセット
          </button>
        ) : (
          <div className="lesson-card p-4 border-2 border-red-200">
            <p className="text-sm text-red-600 font-bold mb-3">本当にリセットしますか？</p>
            <div className="flex gap-3">
              <button onClick={() => { resetProgress(); setShowReset(false) }} className="flex-1 py-2 rounded-xl bg-red-500 text-white text-sm font-bold">リセット</button>
              <button onClick={() => setShowReset(false)} className="flex-1 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-bold">キャンセル</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
