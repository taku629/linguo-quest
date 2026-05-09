'use client'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import CharacterAvatar from '@/components/characters/CharacterAvatar'
import { useUserProgress } from '@/hooks/useUserProgress'

const CHAT_CHARS = [
  { id: 'luna', name: 'ルナ', color: '#7C3AED', desc: 'やさしく丁寧に添削' },
  { id: 'hana', name: 'ハナ', color: '#D97706', desc: '丁寧で温かい先生' },
  { id: 'ryuu', name: 'リュウ', color: '#0891B2', desc: 'ツンデレなライバル' },
  { id: 'pika', name: 'ピカ', color: '#DB2777', desc: '元気いっぱいの応援' },
]

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatPage() {
  const router = useRouter()
  const { progress } = useUserProgress()
  const [selectedChar, setSelectedChar] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [noApiKey, setNoApiKey] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const startChat = (charId: string) => {
    setSelectedChar(charId)
    const char = CHAT_CHARS.find(c => c.id === charId)!
    setMessages([{
      role: 'assistant',
      content: charId === 'luna'
        ? "Hello! I'm Luna ✨ Let's practice English together! Try writing anything in English, and I'll help you improve!"
        : charId === 'hana'
        ? "Hello there! I'm Hana 🌸 Feel free to write anything in English. I'll gently help you learn!"
        : charId === 'ryuu'
        ? "...Fine. If you want to practice, write something in English. Don't waste my time."
        : "HI HI!! I'm Pika!! 🎉 Write something in English and let's have FUN learning together!!",
    }])
  }

  const send = async () => {
    const text = input.trim()
    if (!text || loading || !selectedChar) return
    setInput('')

    const userMsg: Message = { role: 'user', content: text }
    const next = [...messages, userMsg]
    setMessages(next)
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.map(m => ({ role: m.role, content: m.content })),
          characterId: selectedChar,
        }),
      })
      const data = await res.json()
      if (data.error) {
        setNoApiKey(true)
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: '⚠️ API keyが設定されていません。.env.localに ANTHROPIC_API_KEY を追加してください。',
        }])
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
      }
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '通信エラーが発生しました。もう一度試してみてください。',
      }])
    }
    setLoading(false)
  }

  if (!selectedChar) {
    return (
      <div className="px-4 pt-6 pb-8 space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-400 text-xl">←</button>
          <h1 className="text-xl font-black text-gray-900 dark:text-white">💬 AI会話練習</h1>
        </div>
        <p className="text-sm text-gray-500">
          キャラクターを選んで英語で話しかけよう。<br />
          文法ミスをやさしく添削してくれるよ！
        </p>
        <div className="space-y-3">
          {CHAT_CHARS.map(c => {
            const unlocked = progress.unlockedCharacters.includes(c.id)
            return (
              <button
                key={c.id}
                onClick={() => unlocked && startChat(c.id)}
                disabled={!unlocked}
                className={`w-full lesson-card p-4 flex items-center gap-4 text-left transition-all ${
                  unlocked ? 'active:scale-95 cursor-pointer' : 'opacity-40 cursor-not-allowed'
                }`}
              >
                <CharacterAvatar characterId={c.id} emotion="happy" size={56} />
                <div>
                  <p className="font-black text-gray-800 dark:text-white">{c.name}</p>
                  <p className="text-xs text-gray-500">{c.desc}</p>
                </div>
                {!unlocked && (
                  <span className="ml-auto text-xs text-amber-600 font-bold">🔒</span>
                )}
                {unlocked && (
                  <span className="ml-auto text-2xl">→</span>
                )}
              </button>
            )
          })}
        </div>
        {noApiKey && (
          <div className="lesson-card p-4 border border-amber-300 bg-amber-50">
            <p className="text-sm text-amber-800 font-bold">API Key 未設定</p>
            <p className="text-xs text-amber-700 mt-1">
              <code>.env.local</code> に <code>ANTHROPIC_API_KEY=sk-...</code> を追加してください。
            </p>
          </div>
        )}
      </div>
    )
  }

  const char = CHAT_CHARS.find(c => c.id === selectedChar)!

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <button onClick={() => setSelectedChar(null)} className="text-gray-400 text-xl">←</button>
        <CharacterAvatar characterId={selectedChar} emotion="happy" size={36} />
        <div>
          <p className="font-black text-sm text-gray-800 dark:text-white">{char.name}と英語練習</p>
          <p className="text-xs text-gray-400">英語で話しかけてみよう！</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
            {m.role === 'assistant' && (
              <CharacterAvatar characterId={selectedChar} emotion="happy" size={32} />
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              m.role === 'user'
                ? 'bg-luna-DEFAULT text-white'
                : 'bg-white dark:bg-gray-800 shadow text-gray-800 dark:text-gray-100'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 items-center">
            <CharacterAvatar characterId={selectedChar} emotion="thinking" size={32} />
            <div className="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 shadow">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
            placeholder="Write in English..."
            className="flex-1 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:border-luna-DEFAULT"
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            className="px-4 py-3 rounded-xl font-bold text-white disabled:opacity-40 transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #5B21B6)' }}
          >
            送信
          </button>
        </div>
      </div>
    </div>
  )
}
