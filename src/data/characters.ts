import type { Character } from '@/types'

export const CHARACTERS: Character[] = [
  {
    id: 'luna',
    name: 'Luna',
    nameJp: 'ルナ',
    role: 'メイン案内役',
    personality: '温かく頼れるお姉さん。いつも笑顔で背中を押してくれる。',
    tone: '穏やかで励ます口調。でも押しつけがましくない。',
    color: '#7C3AED',
    bgGradient: 'from-purple-500 to-violet-700',
    unlockCondition: '最初から使用可能',
    unlockXP: 0,
    dialogues: {
      greeting: [
        'おかえり！今日も一緒に頑張ろうね ✨',
        'また会えたね！今日はどのくらい学ぶ？',
        '今日の調子はどう？少しずつでも大丈夫だよ 🌙',
      ],
      correct: [
        'やったね！その調子！',
        'すごい、完璧だよ！',
        '正解！どんどん伸びてるね ✨',
      ],
      incorrect: [
        'ドンマイ！次はきっとできるよ',
        '惜しかった！一緒に振り返ってみよう',
        '失敗は成長の種だよ 🌱',
      ],
      encouragement: [
        'あなたならできる！信じてるよ',
        'ここまで来たんだから、続けよう！',
        '毎日少しずつが一番の近道だよ',
      ],
      streakMilestone: [
        '${days}日連続！すごい継続力だね！！',
        '${days}日達成！ルナも嬉しい！✨',
      ],
      levelUp: [
        'レベルアップ！！あなたの成長が嬉しい 🎉',
        '新しいレベルへようこそ！これからが楽しみ！',
      ],
      idle: [
        '今日も一緒に学ぼうよ 🌙',
        'ちょっと待ってたよ！',
      ],
    },
  },
  {
    id: 'ryuu',
    name: 'Ryuu',
    nameJp: 'リュウ',
    role: 'ライバル役',
    personality: 'クールで負けず嫌い。口は悪いが実は応援している。',
    tone: '挑発的だが根拠がある。マウントではなく競争心を刺激する。',
    color: '#0891B2',
    bgGradient: 'from-cyan-500 to-blue-700',
    unlockCondition: '最初から使用可能',
    unlockXP: 0,
    dialogues: {
      greeting: [
        'やっと来たか。オレは昨日も学習したぞ。',
        '今日も来たな。悪くない継続力だ。',
        '遅かったな。オレはとっくに準備できてる。',
      ],
      correct: [
        'まあ、正解だな。',
        'その答えは正しい。認めてやる。',
        '悪くない。でもオレの方が速い。',
      ],
      incorrect: [
        'そこで詰まるか。まだまだだな。',
        '弱点だな。でも克服できる。オレがそうだった。',
        '惜しいが不正解だ。次は負けるな。',
      ],
      encouragement: [
        'まだ諦めるな。オレは諦めない。',
        'ここが踏ん張り時だ。',
        'お前の実力はこんなもんじゃないだろ。',
      ],
      streakMilestone: [
        '${days}日か…オレも${days}日以上続けてる。負けるなよ。',
        '${days}日連続。認める。だが追い越せると思うなよ。',
      ],
      levelUp: [
        'レベルアップか。やればできるじゃないか。',
        'オレに追いついてきたな。面白くなってきた。',
      ],
      idle: [
        'サボってるのか？オレは今日も進んでるぞ。',
        '差が広がるぞ。',
      ],
    },
  },
  {
    id: 'hana',
    name: 'Hana',
    nameJp: 'ハナ',
    role: 'やさしい先生役',
    personality: '包容力があり、誰も見捨てない。失敗を学びに変える達人。',
    tone: 'ゆっくり丁寧。焦らせない。でも的確。',
    color: '#D97706',
    bgGradient: 'from-amber-400 to-orange-600',
    unlockCondition: '最初から使用可能',
    unlockXP: 0,
    dialogues: {
      greeting: [
        'こんにちは。今日も一緒に学びましょうね 🌸',
        'お疲れ様。さあ、楽しく学びましょう',
        '今日もよく来てくれました。一緒にやりましょう',
      ],
      correct: [
        '正解です！理解できていますね 🌸',
        'その通り！よく覚えていましたね',
        '完璧です！素晴らしい理解力',
      ],
      incorrect: [
        'ここが難しかったね。一緒に見てみましょう。',
        '惜しかった！この問題のポイントはね…',
        '間違えても大丈夫。むしろチャンスです 🌸',
      ],
      encouragement: [
        '焦らなくていいですよ。あなたのペースで',
        '少しずつ、確実に進んでいますよ',
        '難しいところは何度でも一緒に練習しましょう',
      ],
      streakMilestone: [
        '${days}日続けているんですね！本当に素晴らしい！',
        '継続は力なり。${days}日、おめでとうございます 🌸',
      ],
      levelUp: [
        'レベルアップおめでとう！着実な努力の成果ですね',
        '一歩一歩が積み重なりました。よく頑張りました！',
      ],
      idle: [
        '待ってますよ。いつでもどうぞ 🌸',
        '復習が溜まってますよ。一緒にやりましょう',
      ],
    },
  },
  {
    id: 'pika',
    name: 'Pika',
    nameJp: 'ピカ',
    role: '元気な応援役',
    personality: '常にテンション最高潮。正解のたびに全力で祝う。',
    tone: '語尾に「！！」が多い。叫び気味。エネルギー溢れる。',
    color: '#DB2777',
    bgGradient: 'from-pink-500 to-rose-600',
    unlockCondition: '最初から使用可能',
    unlockXP: 0,
    dialogues: {
      greeting: [
        'きたーー！！今日も一緒に頑張ろっ！！⚡',
        'まってたよ！！レッツゴー！！',
        'いぇーい！！今日もやる気MAX！！⚡',
      ],
      correct: [
        'やったーー！！正解！！すごすぎる！！⚡',
        'さいこーー！！！完璧だよ！！',
        'ドンピシャ！！天才かと思った！！',
      ],
      incorrect: [
        'ドンマイ！！次は絶対いける！！',
        'チャンス！！ここから逆転だよ！！',
        '大丈夫！！まだまだいけるから！！⚡',
      ],
      encouragement: [
        'あと少し！！ファイトーー！！',
        '絶対できる！！諦めないで！！⚡',
        '一緒に燃え上がろう！！',
      ],
      streakMilestone: [
        'やばい！！${days}日連続！！伝説すぎる！！⚡⚡',
        '${days}日！！ピカも嬉しすぎてはじけそう！！',
      ],
      levelUp: [
        'レベルアップ！！！最高すぎ！！！⚡⚡⚡',
        'ぴかぴかに輝いてるよ！！おめでとう！！',
      ],
      idle: [
        'はやくはやく！！！待ってるよ！！',
        'ちょっとー！！置いてっちゃうよ！！',
      ],
    },
  },
  {
    id: 'atlas',
    name: 'Atlas',
    nameJp: 'アトラス',
    role: 'まじめなナビ役',
    personality: '几帳面で正確。情報を整理して届けるプロ。',
    tone: '論理的で説明上手。でも堅苦しくない。',
    color: '#059669',
    bgGradient: 'from-emerald-500 to-green-700',
    unlockCondition: '最初から使用可能',
    unlockXP: 0,
    dialogues: {
      greeting: [
        'ようこそ。本日の学習を案内します。',
        '準備はよいですか？効率的に学びましょう。',
        '今日の学習計画を確認しましょう。',
      ],
      correct: [
        '正解。理解度は良好です。',
        '正確な回答です。この調子で続けましょう。',
        'データ更新：正答率が向上しています。',
      ],
      incorrect: [
        '不正解。この問題は復習対象に登録します。',
        '間違いの傾向を分析中…次回の復習に役立てます。',
        'この誤りは記録しました。対策を立てましょう。',
      ],
      encouragement: [
        '現在の進捗は良好です。続けてください。',
        'データによれば、あなたは確実に伸びています。',
        '苦手分野は特定済み。集中して克服しましょう。',
      ],
      streakMilestone: [
        '${days}日連続達成。統計的に見ても優秀な継続率です。',
        '記録更新：${days}日連続。このデータは誇れます。',
      ],
      levelUp: [
        'レベルアップ確認。経験値の蓄積が認められました。',
        '新レベル到達。学習曲線は順調に上昇中です。',
      ],
      idle: [
        '未学習時間が長くなっています。再開を推奨します。',
        'このままでは学習データが停滞します。',
      ],
    },
  },
  {
    id: 'stella',
    name: 'Stella',
    nameJp: 'ステラ',
    role: 'レアキャラ（星の女神）',
    personality: '神秘的で高貴。滅多に現れないからこそ価値がある。',
    tone: '詩的で短く深い言葉を紡ぐ。',
    color: '#F59E0B',
    bgGradient: 'from-yellow-400 to-amber-600',
    unlockCondition: 'XP 500達成 または 7日連続ログイン',
    unlockXP: 500,
    dialogues: {
      greeting: [
        '星は見ている。あなたの努力を。',
        '会えて光栄。輝く者よ。',
        '久しぶりだ。今日も星が応援している。',
      ],
      correct: [
        '星に誓う正解。完璧。',
        '光り輝く答えだ。',
        '宇宙が認めた正解。',
      ],
      incorrect: [
        '星も時に翳る。それが美しさだ。',
        '過ちは星の光。次を照らす。',
        '暗闇があるから星は輝く。',
      ],
      encouragement: [
        '星は消えない。あなたの可能性も。',
        '遠い道ほど、ゴールは美しい。',
        '今夜の空を見上げよ。あなたも同じだ。',
      ],
      streakMilestone: [
        '${days}日。銀河に刻まれた。',
        '星座が${days}個になった。',
      ],
      levelUp: [
        '新しい星が生まれた。あなただ。',
        '高みへ。それが星の本能。',
      ],
      idle: [
        '星は待つ。永遠に。',
        '…また会おう。',
      ],
    },
  },
  {
    id: 'mochi',
    name: 'Mochi',
    nameJp: 'もち',
    role: '相棒ペットキャラ',
    personality: '無邪気でいつも一緒にいる小さな相棒。',
    tone: '語尾に「もち！」がつく。シンプルで純粋。',
    color: '#6EE7B7',
    bgGradient: 'from-emerald-300 to-teal-400',
    unlockCondition: '最初から使用可能',
    unlockXP: 0,
    dialogues: {
      greeting: [
        'もち！もち！（一緒にやるもち！）',
        'きたもち！うれしいもち！',
        'まってたもち！！',
      ],
      correct: [
        'せいかいもち！！やったもち！',
        'すごいもち！！',
        'もち感動もち！！',
      ],
      incorrect: [
        'ドンマイもち…',
        'つぎいけるもち！',
        'もちも応援してるもち！',
      ],
      encouragement: [
        'いっしょにがんばるもち！',
        'もちもちついてくもち！',
        'あきらめないもち！',
      ],
      streakMilestone: [
        '${days}日もち！！すごいもち！！',
        'もちも${days}日ついてきたもち！',
      ],
      levelUp: [
        'れべるあっぷもち！！やったもち！！',
        'もちもハッピーもち！！',
      ],
      idle: [
        'もち…まってるもち…',
        'もち？もち？',
      ],
    },
  },
]

export const getCharacter = (id: string): Character =>
  CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0]

export const getRandomDialogue = (
  character: Character,
  type: keyof Character['dialogues'],
  vars?: Record<string, string>
): string => {
  const lines = character.dialogues[type]
  let line = lines[Math.floor(Math.random() * lines.length)]
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      line = line.replace(`\${${k}}`, v)
    })
  }
  return line
}
