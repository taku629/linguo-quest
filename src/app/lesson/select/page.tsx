'use client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { QUESTIONS, getCategoryQuestionCount } from '@/data/questions'
import CharacterAvatar from '@/components/characters/CharacterAvatar'

const CATEGORY_META: Record<string, { emoji: string; desc: string }> = {
  '基礎単語': { emoji: '📚', desc: '単語の意味を覚えよう' },
  '文法': { emoji: '📖', desc: '正しい文を作ろう' },
  '語彙': { emoji: '💡', desc: '使える単語を増やそう' },
  '動詞': { emoji: '⚡', desc: '動きを表す言葉' },
  '形容詞': { emoji: '🎨', desc: '状態・様子を表す言葉' },
  '熟語': { emoji: '🔗', desc: '慣用句・句動詞' },
  '前置詞': { emoji: '📍', desc: '位置・関係を表す言葉' },
}

const MIN_QUESTIONS = 3

export default function LessonSelectPage() {
  const router = useRouter()
  const countByCategory = getCategoryQuestionCount()

  const handleSelect = (category: string | null) => {
    if (category) {
      sessionStorage.setItem('lessonCategory', category)
    } else {
      sessionStorage.removeItem('lessonCategory')
    }
    router.push('/lesson')
  }

  // Only show categories with enough questions
  const availableCategories = Object.entries(countByCategory)
    .filter(([, count]) => count >= MIN_QUESTIONS)
    .sort(([, a], [, b]) => b - a)

  return (
    <div className="px-4 pt-6 pb-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/" className="text-gray-400 hover:text-gray-600 text-xl leading-none">←</Link>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">カテゴリを選ぼう</h1>
      </div>

      {/* Atlas guides */}
      <div className="flex items-center gap-3 lesson-card p-3 mb-5">
        <CharacterAvatar characterId="atlas" emotion="default" size={48} />
        <p className="text-sm text-gray-700 dark:text-gray-200 font-medium leading-snug">
          学びたいテーマを選んでください。苦手な分野を集中練習するのがおすすめです。
        </p>
      </div>

      {/* All / Random */}
      <button
        onClick={() => handleSelect(null)}
        className="w-full lesson-card p-5 flex items-center gap-4 active:scale-95 transition-transform text-left mb-3"
        style={{ background: 'linear-gradient(135deg, #7C3AED11, #5B21B608)' }}
      >
        <span className="text-4xl">🎲</span>
        <div className="flex-1">
          <p className="font-black text-gray-800 dark:text-white text-base">おまかせ（全カテゴリ）</p>
          <p className="text-xs text-gray-500">{QUESTIONS.length}問からランダム出題</p>
        </div>
        <span className="text-luna-DEFAULT font-bold text-sm">→</span>
      </button>

      {/* Category cards */}
      <div className="grid grid-cols-2 gap-3">
        {availableCategories.map(([category, count]) => {
          const meta = CATEGORY_META[category] ?? { emoji: '📝', desc: '' }
          return (
            <button
              key={category}
              onClick={() => handleSelect(category)}
              className="lesson-card p-4 flex flex-col items-start gap-2 active:scale-95 transition-transform text-left"
            >
              <span className="text-3xl">{meta.emoji}</span>
              <div>
                <p className="font-bold text-gray-800 dark:text-white text-sm">{category}</p>
                <p className="text-xs text-gray-400">{count}問</p>
                {meta.desc && <p className="text-xs text-gray-500 mt-0.5 leading-snug">{meta.desc}</p>}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
