# 夢占いサーチエンジン ✨

AIが夢の内容を詳細に分析し、複数の夢占い情報源から総合的な解釈を提供する検索エンジンです。

## 特徴

- 🤖 **AI自動要素抽出**: GPT-4を使って夢の内容から登場人物、場所、行動、感情などを自動抽出
- 🔍 **マルチソース検索**: 複数の夢占いサイトから情報を収集（トリバゴ方式）
- 🎨 **総合解釈生成**: 各要素を組み合わせて、心理学的・スピリチュアル的な総合解釈を生成
- 💜 **ゆめかわいいデザイン**: パステル紫を基調とした、動く雲・歩く黒猫・光る月の演出

## 抽出される要素

- 👥 登場人物・生物（特徴、関係性、職業、感情）
- ⚡ 行動・出来事
- 📍 場所・環境（天気、時間帯、季節、時代背景）
- 👁️ 視点（一人称/三人称、役割、感情状態）
- 🎨 色・数字・シンボル
- 💭 全体的な感情・雰囲気
- 👨‍👩‍👧‍👦 人間関係（知人/知らない人/家族など）

## 🚀 Vercelで簡単デプロイ（推奨）

Node.jsのインストール不要！ブラウザだけで誰でも使えるサイトを公開できます。

### ステップ1: GitHubにコードをアップロード

1. [GitHub](https://github.com) にアクセスしてログイン（アカウントがなければ無料で作成）
2. 右上の「+」→「New repository」をクリック
3. リポジトリ名を入力（例：`dream-search-engine`）
4. 「Public」を選択
5. 「Create repository」をクリック

6. ターミナルで以下を実行：
```bash
cd /Users/yuuur/develop/gal-251/dream-search-engine
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/dream-search-engine.git
git push -u origin main
```

### ステップ2: Vercelでデプロイ

1. [Vercel](https://vercel.com) にアクセス
2. 「Sign Up」でアカウント作成（GitHubアカウントで連携が簡単）
3. 「Add New Project」をクリック
4. GitHubからリポジトリをインポート
5. 「dream-search-engine」を選択
6. 環境変数を設定：
   - Name: `OPENAI_API_KEY`
   - Value: あなたのOpenAI APIキー（[こちら](https://platform.openai.com/api-keys)で取得）
7. 「Deploy」ボタンをクリック

数分で `https://あなたのプロジェクト名.vercel.app` のようなURLが発行されます！
このURLを共有すれば、誰でもブラウザから使えます。

---

## 💻 ローカル開発（開発者向け）

Node.jsがインストール済みの場合のみ：

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local` ファイルを編集し、OpenAI APIキーを設定：

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く。

## 使い方

1. **夢の内容を入力**: できるだけ詳しく夢の内容を記述してください
   - 登場人物や動物の特徴
   - 場所、天気、時間帯
   - 何が起きたか
   - 一人称視点か三人称視点か
   - 感じた感情

2. **AI解析**: ボタンをクリックすると、AIが自動で：
   - 夢の要素を抽出
   - 各要素の意味を検索
   - 総合的な解釈を生成

3. **結果を確認**:
   - 抽出された要素一覧
   - 各要素の夢占い解釈（複数ソース）
   - 総合的な解釈（ポジティブ/ネガティブな側面、心理学的解釈、スピリチュアル的解釈、実践的アドバイス）

## 技術スタック

- **フロントエンド**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **AI**: OpenAI GPT-4
- **スタイリング**: カスタムCSS（パステル紫テーマ、アニメーション）

## プロジェクト構成

```
dream-search-engine/
├── app/
│   ├── api/
│   │   ├── extract/route.ts    # AI要素抽出API
│   │   ├── search/route.ts     # 夢占い検索API
│   │   └── interpret/route.ts  # 総合解釈生成API
│   ├── page.tsx                # メインページ
│   ├── layout.tsx              # レイアウト
│   └── globals.css             # グローバルスタイル
├── components/
│   ├── DreamInput.tsx          # 夢入力フォーム
│   ├── ElementsList.tsx        # 抽出要素表示
│   ├── SearchResults.tsx       # 検索結果表示
│   └── FinalInterpretation.tsx # 総合解釈表示
├── lib/
│   ├── ai.ts                   # AI処理ロジック
│   └── scraper.ts              # 検索・スクレイピング
└── types/
    └── dream.ts                # 型定義
```

## カスタマイズ

### 夢占い辞書の追加

`lib/scraper.ts` の `DREAM_DICTIONARY` に新しい要素を追加できます：

```typescript
const DREAM_DICTIONARY: Record<string, Array<{ source: string; interpretation: string }>> = {
  '新しい要素': [
    {
      source: 'サイト名',
      interpretation: '解釈内容',
    },
  ],
};
```

### 実際のWeb検索を実装

コメントアウトされているGoogle Custom Search APIの実装例を参考に、実際のWeb検索を追加できます。

## 今後の拡張案

- 🌐 実際の夢占いサイトのスクレイピング実装
- 💾 夢の記録・履歴機能
- 📊 夢の傾向分析
- 🔔 繰り返し見る夢の検出
- 🌍 多言語対応
- 📱 モバイルアプリ化

## ライセンス

MIT

## 注意事項

- このアプリケーションは娯楽・参考目的です
- 夢占いの解釈は科学的根拠に基づくものではありません
- 重要な決断は専門家に相談することをお勧めします
# Dream Search Engine

## デプロイテスト
