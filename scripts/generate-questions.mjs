import Anthropic from '@anthropic-ai/sdk'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const client = new Anthropic()

const CATEGORIES = [
  { name: 'ビジネス英語', difficulty: 'medium', count: 25 },
  { name: 'TOEIC頻出', difficulty: 'medium', count: 25 },
  { name: '日常会話', difficulty: 'easy', count: 25 },
  { name: 'イディオム', difficulty: 'medium', count: 20 },
  { name: '前置詞', difficulty: 'medium', count: 20 },
  { name: '時制・文法', difficulty: 'medium', count: 20 },
  { name: '類義語', difficulty: 'hard', count: 20 },
  { name: 'スラング・口語', difficulty: 'easy', count: 15 },
  { name: 'ことわざ', difficulty: 'hard', count: 15 },
  { name: '発音・スペリング', difficulty: 'medium', count: 15 },
]

async function generateBatch(category, difficulty, count, startIdx) {
  const prompt = `You are generating English learning questions for a Japanese English learning app called LingoStar.
Generate exactly ${count} multiple-choice questions for the category "${category}" at "${difficulty}" difficulty level.

Rules:
- Questions are in Japanese (the app is for Japanese learners)
- Each question has exactly 4 choices
- One correct answer
- Short clear explanation in Japanese
- Relevant to ${category}

Output ONLY a valid JSON array, no other text:
[
  {
    "id": "gen_${category.replace(/[^a-z]/gi, '_').toLowerCase()}_${startIdx + 1}",
    "category": "${category}",
    "difficulty": "${difficulty}",
    "questionType": "multiple_choice",
    "prompt": "問題文",
    "choices": ["選択肢1", "選択肢2", "選択肢3", "選択肢4"],
    "answer": "正解の選択肢（choicesの中の1つと完全一致）",
    "explanation": "日本語の解説文（50字以内）",
    "tags": ["tag1", "tag2"]
  }
]`

  const response = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 4000,
    messages: [{ role: 'user', content: prompt }],
  })

  const text = response.content[0].text
  const jsonMatch = text.match(/\[[\s\S]*\]/)
  if (!jsonMatch) throw new Error(`No JSON found for ${category}`)
  return JSON.parse(jsonMatch[0])
}

async function main() {
  console.log('問題生成開始...')
  const allQuestions = []
  let globalIdx = 100

  for (const cat of CATEGORIES) {
    console.log(`  生成中: ${cat.name} (${cat.count}問)`)
    try {
      const questions = await generateBatch(cat.name, cat.difficulty, cat.count, globalIdx)
      // Fix IDs to be unique
      questions.forEach((q, i) => {
        q.id = `gen_${cat.name.replace(/[^a-zA-Z0-9]/g, '_')}_${globalIdx + i}`
      })
      allQuestions.push(...questions)
      globalIdx += cat.count
      console.log(`  ✓ ${cat.name}: ${questions.length}問生成完了`)
      // Small delay to avoid rate limits
      await new Promise(r => setTimeout(r, 500))
    } catch (err) {
      console.error(`  ✗ ${cat.name} 失敗:`, err.message)
    }
  }

  console.log(`\n合計 ${allQuestions.length}問生成完了`)

  // Write to a separate file to be imported
  const output = `import type { Question } from '@/types'

// Auto-generated questions (${allQuestions.length}問)
export const GENERATED_QUESTIONS: Question[] = ${JSON.stringify(allQuestions, null, 2)}
`
  const outPath = path.join(__dirname, '../src/data/generated-questions.ts')
  fs.writeFileSync(outPath, output, 'utf-8')
  console.log(`\n✅ src/data/generated-questions.ts に書き込み完了`)
  console.log(`   質問数: ${allQuestions.length}`)
}

main().catch(console.error)
