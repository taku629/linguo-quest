import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center space-y-6">
      <div className="text-7xl animate-float">🌙</div>
      <div>
        <h1 className="text-4xl font-black text-luna-DEFAULT">404</h1>
        <p className="text-gray-500 mt-2">このページは見つかりませんでした</p>
        <p className="text-sm text-gray-400 mt-1">ルナも迷子みたい…</p>
      </div>
      <Link href="/">
        <button
          className="px-8 py-4 rounded-2xl font-black text-white text-lg active:scale-95 transition-all"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
        >
          🏠 ホームへ戻る
        </button>
      </Link>
    </div>
  )
}
