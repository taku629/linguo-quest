'use client'
import { useEffect, useState } from 'react'
import CharacterAvatar from './CharacterAvatar'
import type { CharacterEmotion } from '@/types'
import { getCharacter } from '@/data/characters'

interface Props {
  characterId: string
  message: string
  emotion?: CharacterEmotion
  side?: 'left' | 'right'
  size?: number
  className?: string
  autoHide?: number
  onHide?: () => void
}

export default function CharacterBubble({
  characterId,
  message,
  emotion = 'default',
  side = 'left',
  size = 64,
  className = '',
  autoHide,
  onHide,
}: Props) {
  const [visible, setVisible] = useState(true)
  const char = getCharacter(characterId)

  useEffect(() => {
    setVisible(true)
    if (!autoHide) return
    const t = setTimeout(() => {
      setVisible(false)
      onHide?.()
    }, autoHide)
    return () => clearTimeout(t)
  }, [message, autoHide, onHide])

  if (!visible) return null

  return (
    <div
      className={`flex items-end gap-2 animate-slide-up ${
        side === 'right' ? 'flex-row-reverse' : ''
      } ${className}`}
    >
      <div className="flex-shrink-0">
        <CharacterAvatar characterId={characterId} emotion={emotion} size={size} animate />
      </div>
      <div
        className="relative max-w-[220px] rounded-2xl px-4 py-3 text-sm font-medium leading-snug shadow-md"
        style={{ backgroundColor: char.color + '22', borderLeft: `3px solid ${char.color}` }}
      >
        <span className="block text-xs font-bold mb-1" style={{ color: char.color }}>
          {char.nameJp}
        </span>
        <span className="text-gray-800 dark:text-gray-100">{message}</span>
        {/* Tail */}
        <div
          className={`absolute bottom-3 ${side === 'right' ? '-right-2' : '-left-2'} w-3 h-3`}
          style={{
            backgroundColor: char.color + '22',
            clipPath: side === 'right' ? 'polygon(0 0, 100% 50%, 0 100%)' : 'polygon(100% 0, 0 50%, 100% 100%)',
          }}
        />
      </div>
    </div>
  )
}
