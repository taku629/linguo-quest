import type { Question } from '@/types'

export const QUESTIONS: Question[] = [
  // ── Multiple Choice (easy) ─────────────────────────────
  {
    id: 'mc_01',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'multiple_choice',
    prompt: '"apple" の意味はどれ？',
    choices: ['りんご', 'みかん', 'いちご', 'ぶどう'],
    answer: 'りんご',
    explanation: 'apple はりんごです。"An apple a day keeps the doctor away" という有名なことわざがあります。',
    tags: ['fruit', 'noun', 'basic'],
  },
  {
    id: 'mc_02',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'multiple_choice',
    prompt: '"happy" の意味はどれ？',
    choices: ['うれしい', 'かなしい', 'こわい', 'つまらない'],
    answer: 'うれしい',
    explanation: 'happy は「うれしい」「幸せな」を意味する形容詞です。',
    tags: ['emotion', 'adjective', 'basic'],
  },
  {
    id: 'mc_03',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'multiple_choice',
    prompt: '"dog" の意味はどれ？',
    choices: ['犬', '猫', '鳥', '魚'],
    answer: '犬',
    explanation: 'dog は犬です。複数形は dogs。"Hot dog" はホットドッグですが、犬とは関係ありません。',
    tags: ['animal', 'noun', 'basic'],
  },
  {
    id: 'mc_04',
    category: '基礎単語',
    difficulty: 'medium',
    questionType: 'multiple_choice',
    prompt: '"ambitious" の意味として最も近いのはどれ？',
    choices: ['野心的な', '心配性な', '怠け者の', '正直な'],
    answer: '野心的な',
    explanation: 'ambitious は「野心的な」「大志を抱いた」を意味します。名詞は ambition（野心）。',
    tags: ['adjective', 'personality', 'intermediate'],
  },
  {
    id: 'mc_05',
    category: '文法',
    difficulty: 'medium',
    questionType: 'multiple_choice',
    prompt: '"She ___ to school every day." に入る正しい動詞は？',
    choices: ['goes', 'go', 'going', 'gone'],
    answer: 'goes',
    explanation: '主語が三人称単数（She）の現在形では動詞に -s/-es をつけます。go → goes',
    tags: ['grammar', 'verb', 'third-person'],
  },
  {
    id: 'mc_06',
    category: '文法',
    difficulty: 'hard',
    questionType: 'multiple_choice',
    prompt: '"I wish I ___ more time." の正しい形は？',
    choices: ['had', 'have', 'will have', 'having'],
    answer: 'had',
    explanation: '仮定法過去では動詞を過去形にします。"I wish + 主語 + 過去形" で現在の事実に反する願望を表します。',
    tags: ['grammar', 'subjunctive', 'advanced'],
  },

  // ── Word Match ────────────────────────────────────────
  {
    id: 'wm_01',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'word_match',
    prompt: '英語と日本語の意味を正しく結びつけよう！',
    pairs: [
      { left: 'book', right: '本' },
      { left: 'water', right: '水' },
      { left: 'sun', right: '太陽' },
      { left: 'house', right: '家' },
    ],
    answer: 'book:本,water:水,sun:太陽,house:家',
    explanation: '日常的な名詞の基本単語です。これらは最も使われる名詞の一部です。',
    tags: ['noun', 'basic', 'everyday'],
  },
  {
    id: 'wm_02',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'word_match',
    prompt: '色の英語と日本語を結びつけよう！',
    pairs: [
      { left: 'red', right: '赤' },
      { left: 'blue', right: '青' },
      { left: 'green', right: '緑' },
      { left: 'yellow', right: '黄色' },
    ],
    answer: 'red:赤,blue:青,green:緑,yellow:黄色',
    explanation: '基本的な色の英語表現です。",green" には「青信号」の意味もあります（go on green）。',
    tags: ['color', 'basic', 'adjective'],
  },
  {
    id: 'wm_03',
    category: '動詞',
    difficulty: 'medium',
    questionType: 'word_match',
    prompt: '動詞と意味を結びつけよう！',
    pairs: [
      { left: 'create', right: '作る' },
      { left: 'improve', right: '改善する' },
      { left: 'achieve', right: '達成する' },
      { left: 'consider', right: '考慮する' },
    ],
    answer: 'create:作る,improve:改善する,achieve:達成する,consider:考慮する',
    explanation: 'ビジネスや日常でよく使われる動詞です。特に achieve と consider は覚えておきましょう。',
    tags: ['verb', 'intermediate', 'useful'],
  },
  {
    id: 'wm_04',
    category: '形容詞',
    difficulty: 'medium',
    questionType: 'word_match',
    prompt: '感情・状態を表す形容詞を結びつけよう！',
    pairs: [
      { left: 'anxious', right: '不安な' },
      { left: 'grateful', right: '感謝している' },
      { left: 'curious', right: '好奇心旺盛な' },
      { left: 'patient', right: '辛抱強い' },
    ],
    answer: 'anxious:不安な,grateful:感謝している,curious:好奇心旺盛な,patient:辛抱強い',
    explanation: '感情・性格を表す形容詞は英作文でとても役立ちます。',
    tags: ['adjective', 'emotion', 'intermediate'],
  },
  {
    id: 'wm_05',
    category: '熟語',
    difficulty: 'hard',
    questionType: 'word_match',
    prompt: '熟語と意味を結びつけよう！',
    pairs: [
      { left: 'give up', right: '諦める' },
      { left: 'look up', right: '調べる' },
      { left: 'break down', right: '壊れる' },
      { left: 'come up with', right: '思いつく' },
    ],
    answer: 'give up:諦める,look up:調べる,break down:壊れる,come up with:思いつく',
    explanation: '句動詞（phrasal verbs）は英語で非常によく使われます。前置詞や副詞で意味が大きく変わります。',
    tags: ['phrasal-verb', 'advanced', 'idiom'],
  },
  {
    id: 'wm_06',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'word_match',
    prompt: '数字の英語と日本語を結びつけよう！',
    pairs: [
      { left: 'one', right: '1' },
      { left: 'five', right: '5' },
      { left: 'ten', right: '10' },
      { left: 'hundred', right: '100' },
    ],
    answer: 'one:1,five:5,ten:10,hundred:100',
    explanation: '基本的な数の表現です。hundred（100）、thousand（1,000）、million（100万）も覚えましょう。',
    tags: ['number', 'basic'],
  },

  // ── Fill in Blank ─────────────────────────────────────
  {
    id: 'fib_01',
    category: '文法',
    difficulty: 'easy',
    questionType: 'fill_in_blank',
    prompt: '"I ___ a student." （私は学生です。）',
    choices: ['am', 'is', 'are', 'be'],
    answer: 'am',
    explanation: '主語が I のとき、be動詞は "am" を使います。is は三人称単数、are は複数または you に使います。',
    tags: ['grammar', 'be-verb', 'basic'],
  },
  {
    id: 'fib_02',
    category: '文法',
    difficulty: 'easy',
    questionType: 'fill_in_blank',
    prompt: '"She has ___ cats." （彼女は2匹の猫を飼っています。）',
    choices: ['two', 'second', 'twice', 'twin'],
    answer: 'two',
    explanation: '"two" は数詞の「2」です。second（2番目）、twice（2回）とは使い方が違います。',
    tags: ['grammar', 'number', 'basic'],
  },
  {
    id: 'fib_03',
    category: '語彙',
    difficulty: 'medium',
    questionType: 'fill_in_blank',
    prompt: '"The meeting was ___ because no one showed up." （誰も来なかったので会議は___した。）',
    choices: ['cancelled', 'happened', 'started', 'finished'],
    answer: 'cancelled',
    explanation: 'cancel（キャンセルする）の過去分詞は cancelled（米: canceled）。"be cancelled" で受動態「キャンセルされた」。',
    tags: ['vocabulary', 'business', 'intermediate'],
  },
  {
    id: 'fib_04',
    category: '文法',
    difficulty: 'medium',
    questionType: 'fill_in_blank',
    prompt: '"By the time she arrived, we ___ for two hours." （彼女が来た時、私たちはすでに2時間待っていた。）',
    choices: ['had been waiting', 'have waited', 'were waiting', 'waited'],
    answer: 'had been waiting',
    explanation: '過去完了進行形（had been + -ing）は、過去のある時点まで続いていた動作を表します。',
    tags: ['grammar', 'past-perfect', 'advanced'],
  },
  {
    id: 'fib_05',
    category: '語彙',
    difficulty: 'easy',
    questionType: 'fill_in_blank',
    prompt: '"Good ___! Have a nice day." （さようなら！よい一日を。）',
    choices: ['bye', 'morning', 'night', 'luck'],
    answer: 'bye',
    explanation: '"Good bye" は別れの挨拶。"Good morning"（おはよう）、"Good night"（おやすみ）、"Good luck"（頑張って）も覚えましょう。',
    tags: ['greeting', 'basic', 'conversation'],
  },
  {
    id: 'fib_06',
    category: '前置詞',
    difficulty: 'medium',
    questionType: 'fill_in_blank',
    prompt: '"I\'m interested ___ learning languages." （私は語学学習に興味があります。）',
    choices: ['in', 'on', 'at', 'for'],
    answer: 'in',
    explanation: '"be interested in ～" で「〜に興味がある」。in の後は名詞または動名詞（-ing形）が来ます。',
    tags: ['preposition', 'grammar', 'intermediate'],
  },

  // ── Word Order ────────────────────────────────────────
  {
    id: 'wo_01',
    category: '文法',
    difficulty: 'easy',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「私は毎日英語を勉強します」',
    words: ['English', 'I', 'every day', 'study'],
    answer: 'I study English every day',
    explanation: '英語の基本語順：主語(S) + 動詞(V) + 目的語(O) + 副詞(M)。I study English every day.',
    tags: ['grammar', 'word-order', 'basic'],
  },
  {
    id: 'wo_02',
    category: '文法',
    difficulty: 'easy',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「あの映画は面白かったですか？」',
    words: ['interesting', 'was', 'movie', 'that', '?'],
    answer: 'Was that movie interesting ?',
    explanation: 'Yes/No疑問文は：助動詞/be動詞 + 主語 + 動詞〜？の順。Was that movie interesting?',
    tags: ['grammar', 'question', 'basic'],
  },
  {
    id: 'wo_03',
    category: '文法',
    difficulty: 'medium',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「彼女はとても速く走ることができます」',
    words: ['very', 'she', 'fast', 'can', 'run'],
    answer: 'She can run very fast',
    explanation: 'can（助動詞）の後は動詞の原形。副詞（very fast）は動詞の後ろに置きます。',
    tags: ['grammar', 'modal-verb', 'intermediate'],
  },
  {
    id: 'wo_04',
    category: '文法',
    difficulty: 'medium',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「私はまだそのレポートを終えていません」',
    words: ["haven't", 'I', 'report', 'finished', 'the', 'yet'],
    answer: "I haven't finished the report yet",
    explanation: '現在完了形の否定：have not + 過去分詞。yet（まだ）は否定文の文末に置きます。',
    tags: ['grammar', 'present-perfect', 'intermediate'],
  },
  {
    id: 'wo_05',
    category: '文法',
    difficulty: 'hard',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「彼が言ったことが信じられなかった」',
    words: ['said', 'what', "couldn't", 'he', 'I', 'believe'],
    answer: "I couldn't believe what he said",
    explanation: '"what he said" は間接疑問文で「彼が言ったこと」。名詞節として believe の目的語になります。',
    tags: ['grammar', 'indirect-question', 'advanced'],
  },
  {
    id: 'wo_06',
    category: '文法',
    difficulty: 'easy',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「今日はとても暑いです」',
    words: ['today', 'very', 'hot', 'is', "It's"],
    answer: "It's very hot today",
    explanation: '天気・気温は主語に "It" を使います。"It is (= It\'s) + 形容詞" の形。',
    tags: ['grammar', 'weather', 'basic'],
  },

  // ── True / False ──────────────────────────────────────
  {
    id: 'tf_01',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'true_false',
    prompt: '"cat" は「犬」という意味である。',
    choices: ['True', 'False'],
    answer: 'False',
    explanation: '"cat" は「猫」です。「犬」は "dog" です。cat → 猫、dog → 犬、bird → 鳥。',
    tags: ['animal', 'basic', 'vocabulary'],
  },
  {
    id: 'tf_02',
    category: '文法',
    difficulty: 'easy',
    questionType: 'true_false',
    prompt: '"She don\'t like coffee." は文法的に正しい。',
    choices: ['True', 'False'],
    answer: 'False',
    explanation: '三人称単数（She）の否定形は "doesn\'t"（does not）を使います。正しくは "She doesn\'t like coffee."',
    tags: ['grammar', 'negation', 'basic'],
  },
  {
    id: 'tf_03',
    category: '語彙',
    difficulty: 'medium',
    questionType: 'true_false',
    prompt: '"enormous" は「非常に大きい」という意味である。',
    choices: ['True', 'False'],
    answer: 'True',
    explanation: '"enormous" は「巨大な」「非常に大きい」を意味する形容詞。大きさの表現：large＜huge＜enormous＜gigantic。',
    tags: ['adjective', 'size', 'intermediate'],
  },
  {
    id: 'tf_04',
    category: '文法',
    difficulty: 'medium',
    questionType: 'true_false',
    prompt: '"I have been to Tokyo" は「私は今東京にいる」という意味である。',
    choices: ['True', 'False'],
    answer: 'False',
    explanation: '"have been to ～" は「〜に行ったことがある（経験）」を意味します。「今東京にいる」は "I am in Tokyo now" です。',
    tags: ['grammar', 'present-perfect', 'intermediate'],
  },
  {
    id: 'tf_05',
    category: '語彙',
    difficulty: 'hard',
    questionType: 'true_false',
    prompt: '"procrastinate" は「先延ばしにする」という意味である。',
    choices: ['True', 'False'],
    answer: 'True',
    explanation: '"procrastinate" は「先延ばしにする」「ぐずぐずする」を意味します。名詞は procrastination。"Don\'t procrastinate!"（先延ばしにしないで！）',
    tags: ['vocabulary', 'advanced', 'verb'],
  },
  {
    id: 'tf_06',
    category: '発音',
    difficulty: 'medium',
    questionType: 'true_false',
    prompt: '"island" の発音は「アイスランド」に近い。',
    choices: ['True', 'False'],
    answer: 'False',
    explanation: '"island" は「アイランド（aɪlənd）」と発音します。"s" は発音しません。アイスランドは "Iceland" という別の単語です。',
    tags: ['pronunciation', 'intermediate', 'spelling'],
  },

  // ── 追加 Multiple Choice ──────────────────────────────
  {
    id: 'mc_07',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'multiple_choice',
    prompt: '"beautiful" の意味はどれ？',
    choices: ['美しい', 'おいしい', '早い', '強い'],
    answer: '美しい',
    explanation: '"beautiful" は「美しい」を意味する形容詞です。"She is beautiful." のように使います。名詞形は beauty（美しさ）。',
    tags: ['adjective', 'basic', 'appearance'],
  },
  {
    id: 'mc_08',
    category: '語彙',
    difficulty: 'medium',
    questionType: 'multiple_choice',
    prompt: '"necessary" の意味として最も適切なのはどれ？',
    choices: ['必要な', '不思議な', '親切な', '退屈な'],
    answer: '必要な',
    explanation: '"necessary" は「必要な」「不可欠な」を意味する形容詞。"It is necessary to study." で「勉強することが必要だ」。反対語は unnecessary。',
    tags: ['adjective', 'intermediate', 'utility'],
  },
  {
    id: 'mc_09',
    category: '文法',
    difficulty: 'medium',
    questionType: 'multiple_choice',
    prompt: '"The girl ___ lives next door is my friend." に入る関係代名詞は？',
    choices: ['who', 'which', 'what', 'where'],
    answer: 'who',
    explanation: '人を先行詞とする関係代名詞は "who" です。"which" は物・動物、"what" は先行詞なし、"where" は場所の関係副詞です。',
    tags: ['grammar', 'relative-pronoun', 'intermediate'],
  },
  {
    id: 'mc_10',
    category: '文法',
    difficulty: 'medium',
    questionType: 'multiple_choice',
    prompt: '"___ it was raining, we went for a walk." に入る接続詞は？',
    choices: ['Although', 'Because', 'So', 'When'],
    answer: 'Although',
    explanation: '"although" は「〜にもかかわらず」という逆接の接続詞。雨にもかかわらず散歩した、という意味。"even though" も同じ意味で使えます。',
    tags: ['grammar', 'conjunction', 'intermediate'],
  },
  {
    id: 'mc_11',
    category: '文法',
    difficulty: 'hard',
    questionType: 'multiple_choice',
    prompt: '"I ___ him before. We met in Paris." の正しい形は？',
    choices: ['had met', 'have met', 'met', 'was meeting'],
    answer: 'had met',
    explanation: '「会った」(met in Paris) より前に起きた出来事には過去完了形 (had + 過去分詞) を使います。時系列：had met → met。',
    tags: ['grammar', 'past-perfect', 'advanced'],
  },
  {
    id: 'mc_12',
    category: '文法',
    difficulty: 'hard',
    questionType: 'multiple_choice',
    prompt: '"I recommend that she ___ the doctor." の正しい形は？',
    choices: ['see', 'sees', 'saw', 'to see'],
    answer: 'see',
    explanation: '"recommend that 主語 + 動詞の原形" は仮定法現在。三人称単数でも -s をつけません。"suggest / insist / demand" も同じ構文です。',
    tags: ['grammar', 'subjunctive', 'advanced'],
  },

  // ── 追加 Fill in Blank ────────────────────────────────
  {
    id: 'fib_07',
    category: '文法',
    difficulty: 'easy',
    questionType: 'fill_in_blank',
    prompt: '"She ___ to school yesterday." （彼女は昨日学校に行きました。）',
    choices: ['went', 'go', 'goes', 'gone'],
    answer: 'went',
    explanation: '"go" の過去形は "went" です（不規則変化）。yesterday などの過去を示す語と一緒に過去形を使います。',
    tags: ['grammar', 'past-tense', 'basic'],
  },
  {
    id: 'fib_08',
    category: '前置詞',
    difficulty: 'medium',
    questionType: 'fill_in_blank',
    prompt: '"I am afraid ___ making mistakes." （私は間違えることが怖いです。）',
    choices: ['of', 'from', 'about', 'for'],
    answer: 'of',
    explanation: '"be afraid of ～" で「〜が怖い」。of の後は名詞か動名詞（-ing形）が来ます。"be scared of" も同じ意味で使えます。',
    tags: ['preposition', 'intermediate', 'expression'],
  },
  {
    id: 'fib_09',
    category: '文法',
    difficulty: 'hard',
    questionType: 'fill_in_blank',
    prompt: '"The more you practice, ___ you get." （練習すればするほど上手くなる。）',
    choices: ['the better', 'the more better', 'more better', 'better'],
    answer: 'the better',
    explanation: '"The + 比較級〜, the + 比較級…" で「〜すればするほど…」の意味。both parts need "the + comparative"。',
    tags: ['grammar', 'comparative', 'advanced'],
  },
  {
    id: 'fib_10',
    category: '文法',
    difficulty: 'medium',
    questionType: 'fill_in_blank',
    prompt: '"This is ___ best movie I have ever seen." （これは今まで見た中で最高の映画です。）',
    choices: ['the', 'a', 'an', 'one'],
    answer: 'the',
    explanation: '最上級の前には必ず定冠詞 "the" をつけます。"the best / the most beautiful / the fastest" のように使います。',
    tags: ['grammar', 'superlative', 'article'],
  },

  // ── 追加 True / False ────────────────────────────────
  {
    id: 'tf_07',
    category: '文法',
    difficulty: 'easy',
    questionType: 'true_false',
    prompt: '"run" の過去形は "ran" である。',
    choices: ['True', 'False'],
    answer: 'True',
    explanation: '"run" の過去形は "ran"（不規則変化）。"run → ran → run" です。同様に "come → came"、"see → saw" も不規則変化。',
    tags: ['grammar', 'irregular-verb', 'basic'],
  },
  {
    id: 'tf_08',
    category: '文法',
    difficulty: 'medium',
    questionType: 'true_false',
    prompt: '"fewer" は不可算名詞（water, moneyなど）に使う。',
    choices: ['True', 'False'],
    answer: 'False',
    explanation: '"fewer" は可算名詞に、"less" は不可算名詞に使います。例：fewer people（より少ない人々）、less water（より少ない水）。',
    tags: ['grammar', 'quantifier', 'intermediate'],
  },
  {
    id: 'tf_09',
    category: '語彙',
    difficulty: 'medium',
    questionType: 'true_false',
    prompt: '"affect" は主に動詞、"effect" は主に名詞として使う。',
    choices: ['True', 'False'],
    answer: 'True',
    explanation: '"affect"（動詞）= 影響を与える。"effect"（名詞）= 影響・効果。例："Stress affects health."（ストレスは健康に影響する）/ "the effect of stress"（ストレスの影響）',
    tags: ['vocabulary', 'commonly-confused', 'intermediate'],
  },
  {
    id: 'tf_10',
    category: '語彙',
    difficulty: 'hard',
    questionType: 'true_false',
    prompt: '"quite" と "quiet" は同じ発音である。',
    choices: ['True', 'False'],
    answer: 'False',
    explanation: '"quite"（/kwaɪt/）= かなり・まったく。"quiet"（/ˈkwaɪət/）= 静かな。発音が異なります。"It\'s quite quiet here."（ここはかなり静かだ）と両方使えます。',
    tags: ['pronunciation', 'commonly-confused', 'intermediate'],
  },

  // ── 追加 Word Order ───────────────────────────────────
  {
    id: 'wo_07',
    category: '文法',
    difficulty: 'easy',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「あなたはどこに住んでいますか？」',
    words: ['do', 'Where', 'live', 'you', '?'],
    answer: 'Where do you live ?',
    explanation: 'Wh疑問文：疑問詞 + 助動詞 + 主語 + 動詞の順。Where do you live? はよく使う基本表現。',
    tags: ['grammar', 'wh-question', 'basic'],
  },
  {
    id: 'wo_08',
    category: '文法',
    difficulty: 'medium',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「なぜ英語を勉強しているの？」',
    words: ['studying', 'Why', 'English', 'are', 'you', '?'],
    answer: 'Why are you studying English ?',
    explanation: 'Wh疑問文（進行形）：Why + are + you + 動詞-ing の順。現在進行形の疑問文は be動詞を主語の前に置きます。',
    tags: ['grammar', 'wh-question', 'intermediate'],
  },
  {
    id: 'wo_09',
    category: '文法',
    difficulty: 'medium',
    questionType: 'word_order',
    prompt: '正しい順番に並べ替えよう：「このレポートを提出するのを忘れないで」',
    words: ["Don't", 'this', 'to', 'forget', 'report', 'submit'],
    answer: "Don't forget to submit this report",
    explanation: '"forget to + 動詞原形" で「〜するのを忘れる」。"Don\'t forget to submit" は命令文の否定形（Don\'t + 動詞原形）です。',
    tags: ['grammar', 'imperative', 'intermediate'],
  },

  // ── 追加 Word Match ───────────────────────────────────
  {
    id: 'wm_07',
    category: '基礎単語',
    difficulty: 'easy',
    questionType: 'word_match',
    prompt: '職業の英語と日本語を結びつけよう！',
    pairs: [
      { left: 'doctor', right: '医者' },
      { left: 'teacher', right: '先生' },
      { left: 'lawyer', right: '弁護士' },
      { left: 'engineer', right: 'エンジニア' },
    ],
    answer: 'doctor:医者,teacher:先生,lawyer:弁護士,engineer:エンジニア',
    explanation: '職業を表す名詞は就活や自己紹介でよく使います。engineer は「技術者」全般を指し、IT・機械・電気など様々な分野があります。',
    tags: ['noun', 'job', 'basic'],
  },
  {
    id: 'wm_08',
    category: '語彙',
    difficulty: 'medium',
    questionType: 'word_match',
    prompt: '頻度を表す副詞を結びつけよう！',
    pairs: [
      { left: 'always', right: 'いつも' },
      { left: 'sometimes', right: 'ときどき' },
      { left: 'never', right: '決して〜ない' },
      { left: 'often', right: 'よく・しばしば' },
    ],
    answer: 'always:いつも,sometimes:ときどき,never:決して〜ない,often:よく・しばしば',
    explanation: '頻度副詞の順：always(100%)＞usually(80%)＞often(60%)＞sometimes(40%)＞rarely(20%)＞never(0%)。be動詞の後、一般動詞の前に置きます。',
    tags: ['adverb', 'frequency', 'intermediate'],
  },
  {
    id: 'wm_09',
    category: '語彙',
    difficulty: 'hard',
    questionType: 'word_match',
    prompt: '性格・態度を表す形容詞を結びつけよう！',
    pairs: [
      { left: 'brave', right: '勇敢な' },
      { left: 'humble', right: '謙虚な' },
      { left: 'sincere', right: '誠実な' },
      { left: 'patient', right: '忍耐強い' },
    ],
    answer: 'brave:勇敢な,humble:謙虚な,sincere:誠実な,patient:忍耐強い',
    explanation: '人物描写でよく使われる形容詞。"patient" には「患者」という名詞の意味もあるので注意。"She is a patient person."（彼女は忍耐強い）',
    tags: ['adjective', 'personality', 'advanced'],
  },
]

export const CATEGORIES = ['基礎単語', '文法', '語彙', '動詞', '形容詞', '熟語', '前置詞'] as const
export type QuestionCategory = (typeof CATEGORIES)[number]

export const getQuestionsByDifficulty = (difficulty: string) =>
  QUESTIONS.filter((q) => q.difficulty === difficulty)

export const getQuestionsByType = (type: string) =>
  QUESTIONS.filter((q) => q.questionType === type)

export const getCategoryQuestionCount = (): Record<string, number> => {
  const counts: Record<string, number> = {}
  for (const q of QUESTIONS) {
    counts[q.category] = (counts[q.category] ?? 0) + 1
  }
  return counts
}

export const getRandomQuestions = (count: number, category?: string): Question[] => {
  const primary = category
    ? QUESTIONS.filter((q) => q.category === category)
    : QUESTIONS

  const shuffled = [...primary].sort(() => Math.random() - 0.5)
  const types = ['multiple_choice', 'word_match', 'fill_in_blank', 'word_order', 'true_false']
  const selected: Question[] = []

  // At least one of each available type
  for (const type of types) {
    const q = shuffled.find((q) => q.questionType === type && !selected.some((s) => s.id === q.id))
    if (q) selected.push(q)
  }

  // Fill from primary pool
  for (const q of shuffled) {
    if (selected.length >= count) break
    if (!selected.some((s) => s.id === q.id)) selected.push(q)
  }

  // Supplement from all questions if primary pool is too small
  if (selected.length < count) {
    const supplement = [...QUESTIONS]
      .sort(() => Math.random() - 0.5)
      .filter((q) => !selected.some((s) => s.id === q.id))
    for (const q of supplement) {
      if (selected.length >= count) break
      selected.push(q)
    }
  }

  return selected.slice(0, count).sort(() => Math.random() - 0.5)
}

export const getReviewQuestions = (weakItemIds: string[], count: number): Question[] => {
  const weak = QUESTIONS.filter((q) => weakItemIds.includes(q.id))
  const other = QUESTIONS.filter((q) => !weakItemIds.includes(q.id))
  return [...weak, ...other].slice(0, count)
}
