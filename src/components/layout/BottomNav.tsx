'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUserProgress } from '@/hooks/useUserProgress'
import { getDueReviews } from '@/utils/review'

const NAV = [
  { href: '/', icon: '🏠', label: 'ホーム' },
  { href: '/review', icon: '📖', label: '復習' },
  { href: '/profile', icon: '👤', label: 'プロフィール' },
  { href: '/characters', icon: '✨', label: 'キャラ' },
]

export default function BottomNav() {
  const pathname = usePathname()
  const { progress } = useUserProgress()
  const dueCount = getDueReviews(progress.weakItems).length

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 safe-bottom">
      <div className="max-w-lg mx-auto flex">
        {NAV.map(({ href, icon, label }) => {
          const active = pathname === href
          const isReview = href === '/review'
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
                active
                  ? 'text-luna-DEFAULT'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              <span className={`text-2xl transition-transform relative ${active ? 'scale-110' : ''}`}>
                {icon}
                {isReview && dueCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 rounded-full bg-red-500 text-white text-[10px] font-black flex items-center justify-center px-0.5 leading-none">
                    {dueCount > 9 ? '9+' : dueCount}
                  </span>
                )}
              </span>
              <span className={`text-xs font-medium ${active ? 'text-luna-DEFAULT' : ''}`}>
                {label}
              </span>
              {active && (
                <div className="absolute bottom-0 h-0.5 w-8 rounded-full bg-luna-DEFAULT" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
