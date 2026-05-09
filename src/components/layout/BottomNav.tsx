'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/', icon: '🏠', label: 'ホーム' },
  { href: '/story', icon: '📖', label: 'ストーリー' },
  { href: '/battle', icon: '⚡', label: 'バトル' },
  { href: '/chat', icon: '💬', label: 'AI会話' },
  { href: '/profile', icon: '👤', label: 'プロフ' },
]

const MORE_MENU = [
  { href: '/review', icon: '📖', label: '復習' },
  { href: '/characters', icon: '✨', label: 'キャラ図鑑' },
  { href: '/settings', icon: '⚙️', label: '設定' },
]

export default function BottomNav() {
  const pathname = usePathname()
  const [showMore, setShowMore] = useState(false)

  // BottomNavを表示しないページ
  const hideOn = ['/lesson', '/onboarding', '/story/']
  if (hideOn.some(p => pathname.startsWith(p))) return null

  return (
    <>
      {/* More menu overlay */}
      {showMore && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMore(false)}
        >
          <div
            className="absolute bottom-16 right-2 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {MORE_MENU.map(({ href, icon, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setShowMore(false)}
                className={`flex items-center gap-3 px-5 py-3 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                  pathname === href ? 'text-luna-DEFAULT' : 'text-gray-700 dark:text-gray-200'
                }`}
              >
                <span className="text-xl">{icon}</span>
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-lg mx-auto flex">
          {NAV.map(({ href, icon, label }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
                  active ? 'text-luna-DEFAULT' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                <span className={`text-2xl transition-transform ${active ? 'scale-110' : ''}`}>{icon}</span>
                <span className={`text-xs font-medium ${active ? 'text-luna-DEFAULT' : ''}`}>{label}</span>
                {active && <div className="absolute bottom-0 h-0.5 w-8 rounded-full bg-luna-DEFAULT" />}
              </Link>
            )
          })}
          {/* More button */}
          <button
            onClick={() => setShowMore(v => !v)}
            className={`flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
              showMore ? 'text-luna-DEFAULT' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
          >
            <span className="text-2xl">⋯</span>
            <span className="text-xs font-medium">もっと</span>
          </button>
        </div>
      </nav>
    </>
  )
}
