'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import { useOnboarding } from '@/hooks/useOnboarding'

const STEPS = [
  {
    charId: 'luna',
    emotion: 'excited' as const,
    title: 'LingoStar へようこそ！⭐',
    body: 'ルナと一緒に英語を学ぼう！毎日たった3〜5分で、楽しく英語が上達できるよ。',
    bg: 'from-luna-light to-purple-50',
    accent: 'text-luna-DEFAULT',
  },
  {
    charId: 'mochi',
    emotion: 'happy' as const,
    title: '5つの問題形式',
    body: '4択・単語マッチ・穴埋め・並び替え・True/False の多彩な問題で飽きずに続けられるもち！',
    bg: 'from-mochi/20 to-green-50',
    accent: 'text-atlas-DEFAULT',
  },
  {
    charId: 'ryuu',
    emotion: 'default' as const,
    title: 'Streak を繋げろ',
    body: '毎日レッスンをこなすと Streak（連続日数）が増える。オレより長く続けてみろよ。',
    bg: 'from-ryuu-light/50 to-cyan-50',
    accent: 'text-ryuu-DEFAULT',
  },
  {
    charId: 'pika',
    emotion: 'excited' as const,
    title: 'XP でレベルアップ！',
    body: '問題に正解すると XP がもらえる！レベルが上がると新しいキャラが解放されるよ！',
    bg: 'from-pika-light/50 to-pink-50',
    accent: 'text-pika-DEFAULT',
  },
  {
    charId: 'hana',
    emotion: 'happy' as const,
    title: '苦手問題を復習しよう',
    body: '間違えた問題は自動でリストに入るの。復習で弱点を克服して、どんどん成長しよう！',
    bg: 'from-hana-light/50 to-yellow-50',
    accent: 'text-hana-DEFAULT',
  },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const router = useRouter()
  const { completeOnboarding } = useOnboarding()
  const current = STEPS[step]

  const next = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1)
    } else {
      completeOnboarding()
      router.push('/')
    }
  }

  const skip = () => {
    completeOnboarding()
    router.push('/')
  }

  return (
    <div className={`min-h-screen flex flex-col bg-gradient-to-b ${current.bg} transition-all duration-500`}>
      {/* Skip */}
      <div className="flex justify-end px-4 pt-4">
        <button onClick={skip} className="text-sm text-gray-400 underline">スキップ</button>
      </div>

      {/* Steps indicator */}
      <div className="flex justify-center gap-2 mt-2 mb-8">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === step ? 'w-8 bg-luna-DEFAULT' : i < step ? 'w-2 bg-luna-DEFAULT/40' : 'w-2 bg-gray-200'
            }`}
          />
        ))}
      </div>

      {/* Character */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-6">
        <div className="animate-bounce-in">
          <CharacterAvatar
            characterId={current.charId}
            emotion={current.emotion}
            size={140}
            animate
          />
        </div>

        <div className="animate-slide-up space-y-3" key={step}>
          <h1 className={`text-2xl font-black ${current.accent}`}>{current.title}</h1>
          <p className="text-gray-600 text-base leading-relaxed">{current.body}</p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-12">
        <button
          onClick={next}
          className="w-full py-5 rounded-2xl font-black text-xl text-white shadow-lg active:scale-95 transition-all"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
        >
          {step < STEPS.length - 1 ? '次へ →' : '始めよう！⭐'}
        </button>
      </div>
    </div>
  )
}
