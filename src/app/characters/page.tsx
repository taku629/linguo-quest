'use client'
import { useState } from 'react'
import { useUserProgress } from '@/hooks/useUserProgress'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import { CHARACTERS } from '@/data/characters'
import type { CharacterEmotion } from '@/types'

const EMOTIONS: CharacterEmotion[] = ['default', 'happy', 'excited', 'sad', 'thinking', 'surprised', 'proud']
const EMOTION_LABELS: Record<CharacterEmotion, string> = {
  default: '通常',
  happy: '嬉しい',
  excited: '興奮',
  sad: '悲しい',
  thinking: '考え中',
  surprised: '驚き',
  proud: '誇り',
}

export default function CharactersPage() {
  const { progress } = useUserProgress()
  const [selected, setSelected] = useState<string | null>(null)
  const [previewEmotion, setPreviewEmotion] = useState<CharacterEmotion>('default')

  const selectedChar = CHARACTERS.find((c) => c.id === selected)
  const isUnlocked = (id: string) => progress.unlockedCharacters.includes(id)

  const dialogueSamples = selectedChar
    ? [
        { label: 'あいさつ', line: selectedChar.dialogues.greeting[0] },
        { label: '正解時', line: selectedChar.dialogues.correct[0] },
        { label: '不正解時', line: selectedChar.dialogues.incorrect[0] },
        { label: '励まし', line: selectedChar.dialogues.encouragement[0] },
      ]
    : []

  return (
    <div className="px-4 pt-6 pb-8">
      <h1 className="text-2xl font-black text-gray-800 dark:text-white mb-2">キャラクター図鑑</h1>
      <p className="text-sm text-gray-500 mb-5">
        {progress.unlockedCharacters.length}/7体 解放済み
      </p>

      {/* Character grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {CHARACTERS.map((char) => {
          const unlocked = isUnlocked(char.id)
          return (
            <button
              key={char.id}
              onClick={() => {
                if (!unlocked) return
                setSelected(selected === char.id ? null : char.id)
                setPreviewEmotion('default')
              }}
              className={`lesson-card p-4 flex flex-col items-center gap-2 transition-all active:scale-95 ${
                !unlocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'
              }`}
              style={selected === char.id ? { outline: `2px solid ${char.color}`, outlineOffset: '2px' } : {}}
            >
              {!unlocked ? (
                <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-3xl grayscale">
                  🔒
                </div>
              ) : (
                <CharacterAvatar
                  characterId={char.id}
                  emotion={selected === char.id ? previewEmotion : 'default'}
                  size={64}
                  animate={selected === char.id}
                />
              )}
              <div className="text-center">
                <p className="font-black text-sm text-gray-800 dark:text-white">
                  {unlocked ? char.nameJp : '???'}
                </p>
                <p className="text-xs text-gray-500">{unlocked ? char.role : char.unlockCondition}</p>
              </div>
              {selected === char.id && (
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: char.color }} />
              )}
            </button>
          )
        })}
      </div>

      {/* Detail panel */}
      {selectedChar && (
        <div className="lesson-card p-5 space-y-4 animate-slide-up">
          <div className="flex items-center gap-4">
            <CharacterAvatar
              characterId={selectedChar.id}
              emotion={previewEmotion}
              size={80}
              animate
            />
            <div>
              <h2 className="text-xl font-black" style={{ color: selectedChar.color }}>
                {selectedChar.name}
              </h2>
              <p className="text-sm text-gray-500">{selectedChar.nameJp} / {selectedChar.role}</p>
              <p className="text-xs text-gray-400 mt-1">{selectedChar.personality}</p>
            </div>
          </div>

          {/* Expression picker */}
          <div>
            <p className="text-xs font-bold text-gray-500 mb-2">表情を見てみよう</p>
            <div className="flex flex-wrap gap-2">
              {EMOTIONS.map((e) => (
                <button
                  key={e}
                  onClick={() => setPreviewEmotion(e)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    previewEmotion === e
                      ? 'text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                  style={previewEmotion === e ? { backgroundColor: selectedChar.color } : {}}
                >
                  {EMOTION_LABELS[e]}
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-gray-400">口調</p>
              <p className="font-medium text-gray-700 dark:text-gray-200">{selectedChar.tone.substring(0, 30)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">解放条件</p>
              <p className="font-medium text-gray-700 dark:text-gray-200">{selectedChar.unlockCondition}</p>
            </div>
          </div>

          {/* Dialogue samples */}
          <div>
            <p className="text-xs font-bold text-gray-500 mb-2">セリフサンプル</p>
            <div className="space-y-2">
              {dialogueSamples.map(({ label, line }) => (
                <div key={label} className="p-3 rounded-xl" style={{ backgroundColor: selectedChar.color + '11' }}>
                  <span className="text-xs font-bold" style={{ color: selectedChar.color }}>{label}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-200 mt-0.5 leading-snug">「{line}」</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Locked characters info */}
      <div className="mt-6 lesson-card p-4">
        <h3 className="font-bold text-sm text-gray-700 dark:text-gray-200 mb-3">未解放キャラの解放条件</h3>
        {CHARACTERS.filter((c) => !isUnlocked(c.id)).map((c) => (
          <div key={c.id} className="flex items-center gap-3 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-lg">
              🔒
            </div>
            <div>
              <p className="text-sm font-bold text-gray-600 dark:text-gray-300">???</p>
              <p className="text-xs text-gray-400">{c.unlockCondition}</p>
            </div>
          </div>
        ))}
        {CHARACTERS.every((c) => isUnlocked(c.id)) && (
          <p className="text-sm text-center text-green-600 font-bold">全キャラ解放済み！🌟</p>
        )}
      </div>
    </div>
  )
}
