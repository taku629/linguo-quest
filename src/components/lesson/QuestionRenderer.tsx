'use client'
import type { Question } from '@/types'
import MultipleChoice from './MultipleChoice'
import WordMatch from './WordMatch'
import FillInBlank from './FillInBlank'
import WordOrder from './WordOrder'
import TrueFalse from './TrueFalse'

interface Props {
  question: Question
  onAnswer: (answer: string) => void
  showFeedback: boolean
  isCorrect: boolean | null
}

// key={question.id} on each component forces React to unmount/remount when
// the question changes, resetting internal state (selected, matched, etc.)
export default function QuestionRenderer({ question, onAnswer, showFeedback, isCorrect }: Props) {
  const shared = { question, onAnswer, showFeedback, isCorrect }
  switch (question.questionType) {
    case 'multiple_choice':
      return <MultipleChoice key={question.id} {...shared} />
    case 'word_match':
      return <WordMatch key={question.id} {...shared} />
    case 'fill_in_blank':
      return <FillInBlank key={question.id} {...shared} />
    case 'word_order':
      return <WordOrder key={question.id} {...shared} />
    case 'true_false':
      return <TrueFalse key={question.id} {...shared} />
    default:
      return null
  }
}
