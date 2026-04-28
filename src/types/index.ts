export type QuestionType =
  | 'multiple_choice'
  | 'word_match'
  | 'fill_in_blank'
  | 'word_order'
  | 'true_false'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Question {
  id: string
  category: string
  difficulty: Difficulty
  questionType: QuestionType
  prompt: string
  choices?: string[]
  pairs?: { left: string; right: string }[]
  words?: string[]
  answer: string
  explanation: string
  tags: string[]
}

export interface WeakItem {
  questionId: string
  wrongCount: number
  lastSeen: string
  nextReview: string
}

export interface UserProgress {
  xp: number
  level: number
  streak: number
  lastStudyDate: string
  completedLessons: number
  totalCorrect: number
  totalAnswered: number
  weakItems: WeakItem[]
  unlockedCharacters: string[]
  badges: string[]
  favoriteCharacter: string
  totalStudyDays: number
  characterAffinity: Record<string, number>
  lessonHistory: LessonResult[]
  streakFreezes: number
  dailyGoal: number
}

export interface LessonResult {
  date: string
  correct: number
  total: number
  xpGained: number
  questionIds: string[]
}

export interface AnswerRecord {
  questionId: string
  isCorrect: boolean
  userAnswer: string
}

export type CharacterEmotion =
  | 'default'
  | 'happy'
  | 'excited'
  | 'sad'
  | 'thinking'
  | 'surprised'
  | 'proud'

export interface Character {
  id: string
  name: string
  nameJp: string
  role: string
  personality: string
  tone: string
  color: string
  bgGradient: string
  unlockCondition: string
  unlockXP: number
  dialogues: {
    greeting: string[]
    correct: string[]
    incorrect: string[]
    encouragement: string[]
    streakMilestone: string[]
    levelUp: string[]
    idle: string[]
  }
}

export interface Badge {
  id: string
  name: string
  nameJp: string
  description: string
  icon: string
  condition: (progress: UserProgress) => boolean
  xpReward: number
}
