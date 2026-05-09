import type { Metadata, Viewport } from 'next'
import './globals.css'
import BottomNav from '@/components/layout/BottomNav'

export const metadata: Metadata = {
  title: 'LingoStar - キャラクターと学ぶ語学アプリ',
  description: '7体のオリジナルキャラクターが導く、毎日続けたくなる語学学習アプリ',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LingoStar',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#7C3AED',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[var(--bg)]">
        <main className="max-w-lg mx-auto min-h-screen pb-24">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
