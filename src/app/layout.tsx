import type { Metadata, Viewport } from 'next'
import './globals.css'
import BottomNav from '@/components/layout/BottomNav'

export const metadata: Metadata = {
  title: 'LingoStar ⭐ - キャラクターと学ぶ英語',
  description: '7体のオリジナルキャラと毎日3分で英語を学ぼう。AI会話練習・VNストーリー・スピードバトルで楽しく上達。',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LingoStar',
  },
  openGraph: {
    title: 'LingoStar ⭐ - キャラクターと学ぶ英語',
    description: '7体のオリジナルキャラと毎日3分で英語を学ぼう。AI会話練習・VNストーリー・スピードバトルで楽しく上達。',
    type: 'website',
    locale: 'ja_JP',
    images: [{ url: '/og-image.svg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LingoStar ⭐',
    description: 'キャラクターと学ぶ英語アプリ。AI添削・ストーリー・バトル搭載',
    images: ['/og-image.svg'],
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
