import type { Metadata } from 'next'
import './globals.css'
import BottomNav from '@/components/layout/BottomNav'
import PwaInit from '@/components/PwaInit'

export const metadata: Metadata = {
  title: 'LingoStar - キャラクターと学ぶ語学アプリ',
  description: '7体のオリジナルキャラクターが導く、毎日続けたくなる語学学習アプリ',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[var(--bg)]">
        <PwaInit />
        <main className="max-w-lg mx-auto min-h-screen pb-24">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
