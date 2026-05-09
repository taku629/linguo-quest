export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center space-y-3">
        <div className="text-5xl animate-spin">⭐</div>
        <p className="text-sm text-gray-400 font-medium">読み込み中...</p>
      </div>
    </div>
  )
}
