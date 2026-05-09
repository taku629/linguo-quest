'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import { useUserProgress } from '@/hooks/useUserProgress'

export default function SettingsPage() {
  const router = useRouter()
  const { progress, resetProgress } = useUserProgress()
  const [soundOn, setSoundOn] = useState(true)
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  useEffect(() => {
    setSoundOn(localStorage.getItem('lingostar_sound') !== 'false')
  }, [])

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    localStorage.setItem('lingostar_sound', next ? 'true' : 'false')
  }

  const handleReset = () => {
    resetProgress()
    localStorage.removeItem('lingostar_onboarded')
    setShowResetConfirm(false)
    router.push('/')
  }

  return (
    <div className="px-4 pt-6 pb-8 space-y-5">
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => router.back()} className="text-gray-400 text-xl">←</button>
        <h1 className="text-xl font-black text-gray-900 dark:text-white">設定</h1>
      </div>

      {/* Sound */}
      <div className="lesson-card p-5">
        <h2 className="font-bold text-gray-700 dark:text-gray-200 mb-4 text-sm">サウンド</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-800 dark:text-gray-100">効果音</p>
            <p className="text-xs text-gray-500 mt-0.5">正解・不正解のサウンド</p>
          </div>
          <button
            onClick={toggleSound}
            className={`relative w-14 h-7 rounded-full transition-colors ${
              soundOn ? 'bg-luna-DEFAULT' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${
              soundOn ? 'translate-x-7' : 'translate-x-0.5'
            }`} />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="lesson-card p-5">
        <h2 className="font-bold text-gray-700 dark:text-gray-200 mb-4 text-sm">学習データ</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-luna-light/30 rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-luna-DEFAULT">{progress.totalAnswered}</p>
            <p className="text-xs text-gray-500 mt-0.5">総回答数</p>
          </div>
          <div className="bg-green-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-green-600">
              {progress.totalAnswered > 0
                ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
                : 0}%
            </p>
            <p className="text-xs text-gray-500 mt-0.5">平均正答率</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-orange-500">{progress.totalStudyDays}</p>
            <p className="text-xs text-gray-500 mt-0.5">学習日数</p>
          </div>
          <div className="bg-stella-light/50 rounded-xl p-3 text-center">
            <p className="text-2xl font-black text-stella-dark">{progress.badges.length}</p>
            <p className="text-xs text-gray-500 mt-0.5">獲得バッジ</p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="lesson-card p-5">
        <h2 className="font-bold text-gray-700 dark:text-gray-200 mb-3 text-sm">アプリについて</h2>
        <div className="flex items-center gap-4">
          <CharacterAvatar characterId="luna" emotion="happy" size={56} />
          <div>
            <p className="font-bold text-gray-800 dark:text-gray-100">LingoStar ⭐</p>
            <p className="text-xs text-gray-500 mt-0.5">毎日3分で英語を学ぼう</p>
            <p className="text-xs text-gray-400 mt-1">v1.0.0</p>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="lesson-card p-5 border border-red-200">
        <h2 className="font-bold text-red-600 mb-3 text-sm">危険な操作</h2>
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="w-full py-3 rounded-xl border-2 border-red-300 text-red-500 font-bold text-sm active:scale-95 transition-all"
          >
            🗑️ 進捗をリセットする
          </button>
        ) : (
          <div className="space-y-3">
            <div className="bg-red-50 rounded-xl p-3 flex items-start gap-3">
              <CharacterAvatar characterId="hana" emotion="sad" size={44} />
              <p className="text-sm text-red-700">本当にリセットしますか？XP・バッジ・連続日数が全て消えます。</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-600 font-bold text-sm"
              >
                キャンセル
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold text-sm active:scale-95 transition-all"
              >
                リセット
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
