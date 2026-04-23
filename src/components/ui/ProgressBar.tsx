'use client'
interface Props {
  value: number
  max?: number
  color?: string
  height?: number
  animated?: boolean
  label?: string
  className?: string
}

export default function ProgressBar({
  value,
  max = 100,
  color = '#7C3AED',
  height = 10,
  animated = true,
  label,
  className = '',
}: Props) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={className}>
      {label && (
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700"
        style={{ height }}
      >
        <div
          className={`rounded-full ${animated ? 'transition-all duration-700 ease-out' : ''}`}
          style={{ width: `${pct}%`, height, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
