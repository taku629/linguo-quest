'use client'
import { useState } from 'react'
import Link from 'next/link'
import { EPISODES } from '@/data/stories'
import { useUserProgress } from '@/hooks/useUserProgress'
import CharacterAvatar from '@/components/characters/CharacterAvatar'

export default function StoryListPage() {
  const { progress } = useUserProgress()

  return (
    <div className="px-4 pt-6 pb-8 space-y-5">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white">📖 ストーリー</h1>
        <span className="ml-auto text-xs text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
          {EPISODES.filter(e => progress.xp >= e.requiredXP).length}/{EPISODES.length} 解放
        </span>
      </div>
      <p className="text-sm text-gray-500">キャラクターのストーリーを読みながら英語を学ぼう</p>

      <div className="space-y-4">
        {EPISODES.map((ep, i) => {
          const unlocked = progress.xp >= ep.requiredXP
          const completed = progress.badges.includes(`story_${ep.id}`) ||
            (typeof window !== 'undefined' && localStorage.getItem(`story_done_${ep.id}`) === 'true')

          return (
            <Link
              key={ep.id}
              href={unlocked ? `/story/${ep.id}` : '#'}
              className={`block ${!unlocked ? 'pointer-events-none' : ''}`}
            >
              <div className={`lesson-card p-4 transition-all ${
                unlocked ? 'active:scale-95 cursor-pointer' : 'opacity-50'
              } ${completed ? 'border-2 border-green-300' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <CharacterAvatar
                      characterId={ep.thumbnailChar}
                      emotion={unlocked ? 'happy' : 'default'}
                      size={64}
                    />
                    {completed && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs text-gray-400 font-mono">EP {i + 1}</span>
                      {completed && <span className="text-xs text-green-600 font-bold">クリア済み</span>}
                    </div>
                    <h3 className="font-black text-gray-800 dark:text-white">{ep.title}</h3>
                    <p className="text-xs text-gray-400 italic">{ep.titleEn}</p>
                    <p className="text-xs text-gray-500 mt-1">{ep.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex gap-1">
                        {ep.characterIds.map(c => (
                          <CharacterAvatar key={c} characterId={c} size={20} />
                        ))}
                      </div>
                      {!unlocked && (
                        <span className="text-xs text-amber-600 font-bold ml-auto">
                          🔒 {ep.requiredXP} XP 必要
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
