export type StoryNodeType = 'dialogue' | 'choice' | 'quiz' | 'end'

export interface StoryChoice {
  text: string       // 日本語の選択肢ラベル
  english: string    // その選択肢の英語（quizの答えになる）
  nextId: string
  affinity?: Record<string, number> // キャラへの好感度変化
}

export interface StoryNode {
  id: string
  type: StoryNodeType
  characterId: string
  emotion: string
  text: string         // キャラのセリフ（日本語 or 英語）
  choices?: StoryChoice[]
  correctChoice?: string  // choice の中で正解の english
  hint?: string
  nextId?: string
  xpReward?: number
}

export interface Episode {
  id: string
  title: string
  titleEn: string
  description: string
  characterIds: string[]  // 登場キャラ
  requiredXP: number
  nodes: StoryNode[]
  thumbnailChar: string
}

export const EPISODES: Episode[] = [
  {
    id: 'ep_01',
    title: 'ルナとの出会い',
    titleEn: 'Meeting Luna',
    description: 'ルナが英語の世界に招待してくれる。最初のエピソード。',
    characterIds: ['luna', 'mochi'],
    requiredXP: 0,
    thumbnailChar: 'luna',
    nodes: [
      {
        id: 'start',
        type: 'dialogue',
        characterId: 'luna',
        emotion: 'excited',
        text: 'ねえねえ！英語を一緒に学ぼうよ！まずは挨拶から始めよう。',
        nextId: 'n1',
      },
      {
        id: 'n1',
        type: 'dialogue',
        characterId: 'mochi',
        emotion: 'happy',
        text: '"Hello" って言えば友達になれるもち！さっそく試してみてもち！',
        nextId: 'q1',
      },
      {
        id: 'q1',
        type: 'choice',
        characterId: 'luna',
        emotion: 'thinking',
        text: '初めて会った人に英語で挨拶するとき、何て言う？',
        choices: [
          { text: 'こんにちは！', english: 'Hello!', nextId: 'correct1', affinity: { luna: 2, mochi: 1 } },
          { text: 'さようなら', english: 'Goodbye!', nextId: 'wrong1' },
          { text: 'ありがとう', english: 'Thank you!', nextId: 'wrong1' },
        ],
        correctChoice: 'Hello!',
        hint: '最もシンプルな挨拶だよ！',
        xpReward: 10,
      },
      {
        id: 'correct1',
        type: 'dialogue',
        characterId: 'luna',
        emotion: 'happy',
        text: '正解！"Hello!" — 完璧な挨拶だよ。これだけで世界中の人と仲良くなれるね！',
        nextId: 'n2',
      },
      {
        id: 'wrong1',
        type: 'dialogue',
        characterId: 'luna',
        emotion: 'sad',
        text: 'うーん、違うな。挨拶は "Hello!" だよ。次は覚えてね！',
        nextId: 'n2',
      },
      {
        id: 'n2',
        type: 'dialogue',
        characterId: 'mochi',
        emotion: 'excited',
        text: 'じゃあ名前を聞くときは？"What is your ___?" もち！',
        nextId: 'q2',
      },
      {
        id: 'q2',
        type: 'choice',
        characterId: 'luna',
        emotion: 'default',
        text: '"名前は何ですか？" を英語で言うと？',
        choices: [
          { text: '名前を聞く', english: 'What is your name?', nextId: 'correct2', affinity: { luna: 3 } },
          { text: '年齢を聞く', english: 'How old are you?', nextId: 'wrong2' },
          { text: '趣味を聞く', english: 'What is your hobby?', nextId: 'wrong2' },
        ],
        correctChoice: 'What is your name?',
        hint: '"name" は名前という意味だよ。',
        xpReward: 10,
      },
      {
        id: 'correct2',
        type: 'dialogue',
        characterId: 'luna',
        emotion: 'excited',
        text: '"What is your name?" — 完璧！ちなみに私の名前は Luna。よろしくね！',
        nextId: 'n3',
      },
      {
        id: 'wrong2',
        type: 'dialogue',
        characterId: 'luna',
        emotion: 'thinking',
        text: '惜しい！名前を聞くときは "What is your name?" だよ。覚えておいてね。',
        nextId: 'n3',
      },
      {
        id: 'n3',
        type: 'dialogue',
        characterId: 'luna',
        emotion: 'proud',
        text: 'よくできた！今日学んだこと：\n✨ Hello! — こんにちは\n✨ What is your name? — 名前は何ですか？\n\nこれで英語の第一歩を踏み出したね！',
        nextId: 'end',
      },
      {
        id: 'end',
        type: 'end',
        characterId: 'mochi',
        emotion: 'excited',
        text: 'エピソード1クリアもち！次のエピソードも頑張ってもち！',
        xpReward: 30,
      },
    ],
  },
  {
    id: 'ep_02',
    title: 'リュウの挑戦状',
    titleEn: "Ryuu's Challenge",
    description: 'ライバルのリュウが英語で勝負を挑んでくる！動詞の変化を乗り越えろ。',
    characterIds: ['ryuu', 'pika'],
    requiredXP: 50,
    thumbnailChar: 'ryuu',
    nodes: [
      {
        id: 'start',
        type: 'dialogue',
        characterId: 'ryuu',
        emotion: 'default',
        text: 'おい。動詞の変化ルール、ちゃんと分かってるか？オレと勝負だ。',
        nextId: 'n1',
      },
      {
        id: 'n1',
        type: 'dialogue',
        characterId: 'pika',
        emotion: 'excited',
        text: 'リュウったら強がっちゃって！でも動詞の変化は大事だよ〜！一緒にやろう！',
        nextId: 'q1',
      },
      {
        id: 'q1',
        type: 'choice',
        characterId: 'ryuu',
        emotion: 'default',
        text: '"go" の過去形は何だ？',
        choices: [
          { text: 'went', english: 'went', nextId: 'correct1', affinity: { ryuu: 3 } },
          { text: 'goed', english: 'goed', nextId: 'wrong1' },
          { text: 'gone', english: 'gone', nextId: 'wrong1' },
        ],
        correctChoice: 'went',
        hint: '不規則動詞だ。go → ??? → gone',
        xpReward: 15,
      },
      {
        id: 'correct1',
        type: 'dialogue',
        characterId: 'ryuu',
        emotion: 'surprised',
        text: 'ち…正解か。go の過去形は went、過去分詞は gone。不規則だから覚えるしかない。',
        nextId: 'q2',
      },
      {
        id: 'wrong1',
        type: 'dialogue',
        characterId: 'ryuu',
        emotion: 'default',
        text: '甘いな。go → went → gone。不規則動詞だ。しっかり覚えろ。',
        nextId: 'q2',
      },
      {
        id: 'q2',
        type: 'choice',
        characterId: 'ryuu',
        emotion: 'default',
        text: '"She ___ to school yesterday." に入るのは？',
        choices: [
          { text: 'went', english: 'went', nextId: 'correct2', affinity: { ryuu: 2, pika: 2 } },
          { text: 'goes', english: 'goes', nextId: 'wrong2' },
          { text: 'go', english: 'go', nextId: 'wrong2' },
        ],
        correctChoice: 'went',
        hint: 'yesterday があるから過去形だ！',
        xpReward: 15,
      },
      {
        id: 'correct2',
        type: 'dialogue',
        characterId: 'pika',
        emotion: 'excited',
        text: 'やった〜！"She went to school yesterday." — 完璧！リュウより賢いかも！',
        nextId: 'n2',
      },
      {
        id: 'wrong2',
        type: 'dialogue',
        characterId: 'ryuu',
        emotion: 'sad',
        text: '… yesterday という過去を示す副詞があるだろう。過去形を使え。',
        nextId: 'n2',
      },
      {
        id: 'n2',
        type: 'dialogue',
        characterId: 'ryuu',
        emotion: 'proud',
        text: 'まあ…悪くなかった。不規則動詞を制すれば英語がぐっと楽になる。続けろ。',
        nextId: 'end',
      },
      {
        id: 'end',
        type: 'end',
        characterId: 'pika',
        emotion: 'excited',
        text: 'エピソード2クリア！リュウに認めてもらえたよ！すごい！',
        xpReward: 40,
      },
    ],
  },
  {
    id: 'ep_03',
    title: 'ハナの英語カフェ',
    titleEn: "Hana's English Café",
    description: 'ハナと一緒にカフェで注文。日常会話の英語フレーズを学ぼう。',
    characterIds: ['hana', 'atlas'],
    requiredXP: 120,
    thumbnailChar: 'hana',
    nodes: [
      {
        id: 'start',
        type: 'dialogue',
        characterId: 'hana',
        emotion: 'happy',
        text: 'いらっしゃい！ここは英語カフェよ。メニューを英語で注文できたらポイントアップ！',
        nextId: 'n1',
      },
      {
        id: 'n1',
        type: 'dialogue',
        characterId: 'atlas',
        emotion: 'default',
        text: 'カフェでの会話は実用的だ。"May I have..." で始めると丁寧な注文になる。',
        nextId: 'q1',
      },
      {
        id: 'q1',
        type: 'choice',
        characterId: 'hana',
        emotion: 'thinking',
        text: 'コーヒーを1杯注文したい。なんと言う？',
        choices: [
          { text: '丁寧に注文する', english: 'May I have a coffee, please?', nextId: 'correct1', affinity: { hana: 3 } },
          { text: '直接的に頼む', english: 'Give me coffee.', nextId: 'ok1' },
          { text: 'ありがとうと言う', english: 'Thank you for coffee.', nextId: 'wrong1' },
        ],
        correctChoice: 'May I have a coffee, please?',
        hint: '"May I have..." は最も丁寧な注文表現よ。',
        xpReward: 15,
      },
      {
        id: 'correct1',
        type: 'dialogue',
        characterId: 'hana',
        emotion: 'excited',
        text: '"May I have a coffee, please?" — 完璧な注文よ！とても礼儀正しくて素敵！',
        nextId: 'q2',
      },
      {
        id: 'ok1',
        type: 'dialogue',
        characterId: 'hana',
        emotion: 'thinking',
        text: '"Give me coffee." でも通じるけど、少し失礼に聞こえるの。"May I have..." の方がいいわ。',
        nextId: 'q2',
      },
      {
        id: 'wrong1',
        type: 'dialogue',
        characterId: 'hana',
        emotion: 'sad',
        text: 'あらあら…それだと注文じゃなくて感謝になっちゃう。"May I have a coffee, please?" ね！',
        nextId: 'q2',
      },
      {
        id: 'q2',
        type: 'choice',
        characterId: 'hana',
        emotion: 'happy',
        text: '"How much is it?" の意味は？',
        choices: [
          { text: 'いくらですか？', english: 'How much is it?', nextId: 'correct2', affinity: { hana: 2, atlas: 2 } },
          { text: '何時ですか？', english: 'What time is it?', nextId: 'wrong2' },
          { text: 'どこですか？', english: 'Where is it?', nextId: 'wrong2' },
        ],
        correctChoice: 'How much is it?',
        hint: '"How much" は量・値段を尋ねるときに使うの。',
        xpReward: 15,
      },
      {
        id: 'correct2',
        type: 'dialogue',
        characterId: 'atlas',
        emotion: 'happy',
        text: '正解。"How much is it?" — 買い物やカフェで必須のフレーズだ。',
        nextId: 'n2',
      },
      {
        id: 'wrong2',
        type: 'dialogue',
        characterId: 'hana',
        emotion: 'thinking',
        text: '違うの。"How much" は「いくら？」という意味。覚えておいてね！',
        nextId: 'n2',
      },
      {
        id: 'n2',
        type: 'dialogue',
        characterId: 'hana',
        emotion: 'proud',
        text: 'よくできました！今日のまとめ：\n☕ May I have a coffee, please?\n💰 How much is it?\n\nこれで英語カフェを楽しめるわ！',
        nextId: 'end',
      },
      {
        id: 'end',
        type: 'end',
        characterId: 'hana',
        emotion: 'excited',
        text: 'エピソード3クリア！カフェマスターに一歩近づいたね！',
        xpReward: 45,
      },
    ],
  },
]
