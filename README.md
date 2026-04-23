# LingoStar ⭐ — キャラクター駆動型語学学習アプリ

7体のオリジナルキャラクターと一緒に、毎日3〜5分で英語を学ぶMVP Webアプリです。

## キャラクター

| キャラ | 役割 | 解放条件 |
|--------|------|--------|
| ルナ (Luna) | メイン案内役 | 最初から |
| リュウ (Ryuu) | ライバル役 | 最初から |
| ハナ (Hana) | やさしい先生役 | 最初から |
| ピカ (Pika) | 元気な応援役 | 最初から |
| アトラス (Atlas) | まじめなナビ役 | 最初から |
| もち (Mochi) | 相棒ペット | 最初から |
| ステラ (Stella) | レアキャラ・星の女神 | XP500 or 7日連続 |

## 機能

- 5種類の問題形式（4択 / 単語マッチ / 穴埋め / 並び替え / True/False）
- XP・レベル・連続日数（Streak）・バッジのゲーミフィケーション
- 間違えた問題の復習システム（簡易スペースド・リピティション）
- キャラクターが場面ごとに感情表現を持って登場
- ローカルストレージによるデータ永続化

## セットアップ

```bash
cd linguo-quest
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く。

## ディレクトリ構成

```
src/
├── types/index.ts          # 全型定義
├── data/
│   ├── characters.ts       # 7キャラのデータとダイアログ
│   ├── questions.ts        # 30問の問題データ
│   └── badges.ts           # バッジ定義と獲得条件
├── hooks/
│   ├── useUserProgress.ts  # XP/streak/level/バッジ管理（localStorage）
│   └── useLesson.ts        # 1レッスン分の進行ロジック
├── utils/
│   ├── xp.ts               # レベル計算・XP計算
│   └── review.ts           # 復習スケジューリング
├── components/
│   ├── characters/
│   │   ├── CharacterAvatar.tsx  # 7体のSVGキャラクター
│   │   └── CharacterBubble.tsx  # セリフバブルUI
│   ├── lesson/              # 問題タイプ別コンポーネント
│   ├── ui/                  # ProgressBar / HeartLife
│   └── layout/BottomNav.tsx
└── app/                     # Next.js App Router ページ
    ├── page.tsx             # ホーム
    ├── lesson/page.tsx      # レッスン
    ├── result/page.tsx      # 結果
    ├── review/page.tsx      # 復習
    ├── profile/page.tsx     # プロフィール
    └── characters/page.tsx  # キャラ図鑑
```

## 問題の追加方法

`src/data/questions.ts` の `QUESTIONS` 配列に追記するだけ:

```ts
{
  id: 'mc_new',
  category: '新カテゴリ',
  difficulty: 'easy',
  questionType: 'multiple_choice',
  prompt: '問題文',
  choices: ['A', 'B', 'C', 'D'],
  answer: 'A',
  explanation: '解説文',
  tags: ['tag1'],
}
```

## キャラクターの追加方法

`src/data/characters.ts` の `CHARACTERS` 配列に追記し、
`src/components/characters/CharacterAvatar.tsx` の `svgMap` にSVGを追加。

## 将来の拡張ポイント

- [ ] Supabase / Firebaseでデータ永続化
- [ ] 他言語（日本語→中国語など）の科目追加
- [ ] スペースド・リピティションのアルゴリズム強化
- [ ] キャラ好感度システム
- [ ] 季節イベント・スキン変更
- [ ] ランキング機能
- [ ] 音声読み上げ
- [ ] PWA対応（オフライン学習）
