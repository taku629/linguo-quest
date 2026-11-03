# STATUS — linguo-quest
最終更新: 2026-10-01

## 一行で
キャラクター駆動型の語学学習アプリ「LingoStar」（Duolingo差別化、252問）。6コミット、Vercelデプロイ対応済。

## 状態
- 問題252問・Supabase認証・PWA・オンボーディング・好感度システム実装
- ✅ 2026-10-01 検証: `npm run build` OK、全主要ページ（/, /lesson, /onboarding, /characters, /battle, /story）200応答
- Supabase未設定でも動作するフォールバック設計（`SUPABASE_CONFIGURED`ガード）→ envなしで即デプロイ可能な状態

## 次の3手
1. **Vercelデプロイ** — `vercel login` → `vercel` →（Supabase使うならenv設定）→ `vercel --prod`。ログインだけ takumu の作業。`--temporary` はビルド通るが deploy が "Not authorized" で不可だった
2. 自分で1レッスン通しでプレイ → `npm run dev` or ローカル `npm run start`（env無しで起動可）
3. ~~toefl-coachとの統合検討~~ → **結論: 不要**。`~/learning/english/toefl-coach` は中身が「Shukatsu OS（就活管理CRM）」に作り替え済みでTOEFL要素ゼロ。統合対象なし

## 公開・収益化までの距離
近い。**Vercelログインしてdeployするだけ**。環境変数無しでも動くのでまずURLを得て、Supabaseは後付けできる。
