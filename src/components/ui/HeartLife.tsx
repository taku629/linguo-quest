'use client'
interface Props {
  lives: number
  maxLives: number
}

export default function HeartLife({ lives, maxLives }: Props) {
  return (
    <div className="flex gap-1" aria-label={`残りライフ ${lives}/${maxLives}`}>
      {Array.from({ length: maxLives }).map((_, i) => (
        <span
          key={i}
          className={`text-xl transition-all duration-300 ${
            i < lives ? 'opacity-100 animate-pop' : 'opacity-30 grayscale'
          }`}
        >
          ❤️
        </span>
      ))}
    </div>
  )
}
