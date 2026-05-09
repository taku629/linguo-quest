'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { EPISODES, type StoryNode } from '@/data/stories'
import { useUserProgress } from '@/hooks/useUserProgress'
import { useSound } from '@/hooks/useSound'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import type { CharacterEmotion } from '@/types'

function Confetti() {
  const colors = ['#7C3AED', '#F59E0B', '#DB2777', '#059669', '#0891B2']
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 24 }).map((_, i) => (
        <div key={i} className="confetti" style={{
          left: `${Math.random() * 100}%`,
          top: `-10px`,
          backgroundColor: colors[i % colors.length],
          animationDelay: `${Math.random() * 0.5}s`,
          animationDuration: `${0.9 + Math.random() * 0.7}s`,
          width: `${6 + Math.random() * 8}px`,
          height: `${6 + Math.random() * 8}px`,
          borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        }} />
      ))}
    </div>
  )
}

export default function EpisodePage() {
  const params = useParams()
  const router = useRouter()
  const { progress, completeLesson } = useUserProgress()
  const { play } = useSound()

  const episode = EPISODES.find(e => e.id === params.id)
  const [nodeId, setNodeId] = useState('start')
  const [xpEarned, setXpEarned] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [done, setDone] = useState(false)
  const [totalXP, setTotalXP] = useState(0)

  if (!episode) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-gray-500">エピソードが見つかりません</p>
        <button onClick={() => router.push('/story')} className="mt-4 text-luna-DEFAULT font-bold">戻る</button>
      </div>
    </div>
  )

  const node = episode.nodes.find(n => n.id === nodeId)
  if (!node) return null

  const handleChoice = (choice: { english: string; nextId: string }) => {
    if (selectedChoice) return
    setSelectedChoice(choice.english)
    const correct = choice.english === node.correctChoice
    setIsCorrect(correct)
    setShowResult(true)

    if (correct) {
      play('correct')
      setXpEarned(prev => prev + (node.xpReward ?? 0))
    } else {
      play('incorrect')
    }
  }

  const advance = () => {
    const target = selectedChoice
      ? node.choices?.find(c => c.english === selectedChoice)?.nextId ?? node.nextId
      : node.nextId

    setSelectedChoice(null)
    setShowResult(false)
    setIsCorrect(null)

    if (!target || target === 'end') {
      // Find end node
      const endNode = episode.nodes.find(n => n.type === 'end')
      if (endNode) {
        setNodeId(endNode.id)
      }
      return
    }
    setNodeId(target)
  }

  const handleEnd = () => {
    const bonus = node.xpReward ?? 0
    const total = xpEarned + bonus
    setTotalXP(total)
    setDone(true)
    play('levelup')
    localStorage.setItem(`story_done_${episode.id}`, 'true')
  }

  if (done) {
    return (
      <div className="px-4 pt-8 pb-8 flex flex-col items-center text-center space-y-6 min-h-screen">
        <Confetti />
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-stella-DEFAULT to-orange-400 flex items-center justify-center text-5xl shadow-lg animate-bounce-in">
          🌟
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">エピソードクリア！</h1>
          <p className="text-gray-500 mt-1">{episode.title}</p>
        </div>
        <div className="lesson-card p-6 w-full">
          <p className="text-4xl font-black text-luna-DEFAULT">+{totalXP} XP</p>
          <p className="text-sm text-gray-500 mt-1">獲得しました！</p>
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={() => router.push('/story')}
            className="flex-1 py-4 rounded-2xl border-2 border-luna-DEFAULT text-luna-DEFAULT font-bold">
            ストーリーへ
          </button>
          <button onClick={() => router.push('/')}
            className="flex-1 py-4 rounded-2xl font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}>
            ホームへ
          </button>
        </div>
      </div>
    )
  }

  const isEnd = node.type === 'end'
  const isChoice = node.type === 'choice'

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-luna-light/20 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 mb-2">
        <button onClick={() => router.push('/story')} className="text-gray-400 text-xl">←</button>
        <div className="flex-1">
          <p className="text-xs text-gray-400 font-mono">{episode.title}</p>
        </div>
        {xpEarned > 0 && (
          <span className="text-sm font-bold text-luna-DEFAULT">+{xpEarned} XP</span>
        )}
      </div>

      {/* Character stage */}
      <div className="flex justify-center py-6">
        <div className="animate-float">
          <CharacterAvatar
            characterId={node.characterId}
            emotion={node.emotion as CharacterEmotion}
            size={120}
            animate
          />
        </div>
      </div>

      {/* Dialogue box */}
      <div className="mx-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 mb-4 animate-slide-up">
        <p className="text-xs font-bold text-luna-DEFAULT mb-1">{node.characterId.toUpperCase()}</p>
        <p className="text-gray-800 dark:text-gray-100 text-base leading-relaxed whitespace-pre-line">
          {node.text}
        </p>
        {isChoice && node.hint && !showResult && (
          <p className="text-xs text-gray-400 mt-2">💡 ヒント: {node.hint}</p>
        )}
      </div>

      {/* Choices */}
      {isChoice && !showResult && (
        <div className="px-4 space-y-3">
          {node.choices?.map((choice, i) => (
            <button
              key={i}
              onClick={() => handleChoice(choice)}
              className="w-full p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-left font-medium text-gray-800 dark:text-gray-100 active:scale-95 transition-all hover:border-luna-DEFAULT"
            >
              <span className="text-luna-DEFAULT font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
              {choice.text}
              <span className="block text-xs text-gray-400 mt-0.5 italic">{choice.english}</span>
            </button>
          ))}
        </div>
      )}

      {/* Result feedback */}
      {isChoice && showResult && (
        <div className={`mx-4 rounded-2xl p-4 mb-4 ${
          isCorrect ? 'bg-green-50 dark:bg-green-900/30 border border-green-200' : 'bg-red-50 dark:bg-red-900/30 border border-red-200'
        }`}>
          <p className={`font-bold mb-1 ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
            {isCorrect ? '✓ 正解！' : '✗ 不正解'}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            正解: <span className="font-bold">{node.correctChoice}</span>
          </p>
        </div>
      )}

      {/* Advance button */}
      {(!isChoice || showResult) && !isEnd && (
        <div className="px-4 mt-auto pb-8">
          <button
            onClick={advance}
            className="w-full py-4 rounded-2xl font-bold text-white active:scale-95 transition-all"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
          >
            次へ →
          </button>
        </div>
      )}

      {/* End button */}
      {isEnd && (
        <div className="px-4 mt-auto pb-8">
          <button
            onClick={handleEnd}
            className="w-full py-4 rounded-2xl font-black text-xl text-white shadow-lg active:scale-95 transition-all"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}
          >
            🌟 エピソード完了！
          </button>
        </div>
      )}
    </div>
  )
}
