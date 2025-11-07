# 🚀 クイックスタートガイド

すぐにゲームを公開して収益化を始める方法！

## ⚡ 5分でデプロイ（GitHub Pages）

### ステップ1: リポジトリの確認

すでにコードはGitリポジトリにプッシュされています！

### ステップ2: GitHub Pagesを有効化

1. **GitHubリポジトリにアクセス**
   - ブラウザでGitHubリポジトリを開く

2. **Settings → Pages**
   - リポジトリの「Settings」タブをクリック
   - 左サイドバーの「Pages」をクリック

3. **デプロイ設定**
   - **Source**: "Deploy from a branch"を選択
   - **Branch**: 現在のブランチ `claude/monetization-project-ideas-011CUswwBVUQQuNefpzkvxCR` を選択
   - **Folder**: `/ (root)` を選択
   - 「Save」をクリック

4. **URLを確認**
   - 5分ほど待つとURLが表示されます
   - 例: `https://<username>.github.io/<repository-name>/`

### ステップ3: ゲームをテスト

1. 表示されたURLにアクセス
2. ゲームが正常に動作するか確認
3. 全ての機能をテスト：
   - クリック機能
   - 建物購入
   - アップグレード購入
   - セーブ/ロード
   - プレステージ

## 💰 収益化開始（Google AdSense）

### 前提条件チェックリスト

- ✅ ゲームが公開されている（GitHub Pages）
- ✅ HTTPSで配信されている（GitHub Pagesは自動対応）
- ✅ プライバシーポリシーが設置されている（完了済み）
- ✅ オリジナルコンテンツがある（完了済み）

### AdSense申請（所要時間: 10分）

1. **AdSenseアカウント作成**
   - https://www.google.com/adsense/ にアクセス
   - 「ご利用開始」をクリック
   - Googleアカウントでログイン

2. **サイト登録**
   - ウェブサイトのURL: GitHub PagesのURLを入力
   - 国を選択
   - 利用規約に同意

3. **審査コードの設置**
   - AdSenseダッシュボードから審査コードをコピー
   - `index.html` の `<head>` タグ内に貼り付け
   - コミット＆プッシュ

4. **審査を待つ**
   - 通常1日〜2週間
   - 審査中もゲームは公開されています

### 審査合格後（所要時間: 15分）

1. **広告ユニット作成**
   - 詳細は `ADSENSE_GUIDE.md` を参照
   - 3つの広告ユニットを作成

2. **広告コード挿入**
   - `index.html` の広告プレースホルダーを置き換え
   - コミット＆プッシュ

3. **収益確認**
   - AdSenseダッシュボードで確認
   - 最初の収益は24-48時間後に反映

## 📈 トラフィック獲得

### 即効性のある方法

#### 1. Reddit投稿（無料）
- **r/incremental_games** - インクリメンタルゲーム専門
  ```
  タイトル: [Web] Idle Empire Builder - 新しい放置系帝国建設ゲーム
  本文:
  作ったばかりの放置ゲームです！
  12種類の建物、プレステージシステム、オフライン収益あり。
  フィードバックお願いします！
  [URL]
  ```

- **r/WebGames** - ブラウザゲーム全般
- **r/gaming** - 一般ゲーマー向け

#### 2. Twitter/X投稿
```
🏰 新作ブラウザゲーム「Idle Empire Builder」をリリース！

✨ 特徴:
・クリックと放置で帝国を築く
・12種類の建物
・戦略的なプレステージシステム
・完全無料！

#indiegame #incremental #idlegame #browsergame
[URL]
```

#### 3. ゲームポータル投稿
- **itch.io** - https://itch.io/ (無料)
  - HTML5ゲームとしてアップロード
  - タグ: idle, incremental, clicker

- **Kongregate** - https://www.kongregate.com/
  - 大規模なプレイヤーベース

- **Newgrounds** - https://www.newgrounds.com/
  - クリエイター向けコミュニティ

### SEO最適化（中長期）

1. **メタタグの追加**（すでに設定済み）
   - タイトル、説明文が最適化されています

2. **OGPタグの追加**
   - SNSでのシェア時のプレビュー設定
   - 下記を `index.html` の `<head>` に追加:

```html
<!-- OGP Tags -->
<meta property="og:title" content="Idle Empire Builder - 放置系帝国建設ゲーム">
<meta property="og:description" content="クリックと放置で巨大な帝国を築こう！中毒性抜群の無料ブラウザゲーム">
<meta property="og:type" content="website">
<meta property="og:url" content="YOUR_GITHUB_PAGES_URL">
<meta property="og:image" content="YOUR_SCREENSHOT_URL">
<meta name="twitter:card" content="summary_large_image">
```

## 🎯 収益目標と戦略

### 最初の1ヶ月

**目標**:
- 100人のデイリーユーザー
- 月間収益 $30-50 (¥4,500-7,500)

**戦略**:
1. Reddit、Twitter、ゲームポータルに投稿
2. フィードバックを収集して改善
3. バグ修正と小さな機能追加

### 3ヶ月後

**目標**:
- 500人のデイリーユーザー
- 月間収益 $150-300 (¥22,500-45,000)

**戦略**:
1. SEO最適化
2. 新機能の追加（実績システム、イベント等）
3. インフルエンサーにコンタクト
4. YouTubeでプレイ動画を作成

### 6ヶ月後

**目標**:
- 2,000人のデイリーユーザー
- 月間収益 $600-1,200 (¥90,000-180,000)

**戦略**:
1. 大規模なマーケティングキャンペーン
2. モバイルアプリ化を検討
3. プレミアムバージョンの提供
4. パートナーシップの構築

## 🔧 よくあるカスタマイズ

### ゲームバランスの調整

難易度を変更したい場合は `js/game.js` を編集：

```javascript
// 建物のコストを安くする
costMultiplier: 1.10  // 1.15 → 1.10 (デフォルトより安い)

// プレステージを簡単にする
return gameState.totalGoldEarned >= 50000000000; // 500億で可能

// クリック効率を上げる
clickPower: 2  // 初期値を1から2に変更
```

### 新しい建物を追加

```javascript
{
    id: 'my_building',
    name: '私の建物',
    icon: '🎪',
    baseCost: 50000000,
    baseProduction: 30000,
    costMultiplier: 1.15,
    description: '新しい建物の説明'
}
```

## 📊 成功のKPI（重要指標）

毎週チェックすべき指標：

1. **ユーザー数**
   - デイリーアクティブユーザー (DAU)
   - 月間アクティブユーザー (MAU)

2. **エンゲージメント**
   - 平均プレイ時間
   - リピート率
   - セッション数

3. **収益**
   - RPM（1000表示あたりの収益）
   - CTR（クリック率）
   - 日次収益

4. **トラフィック元**
   - どこからユーザーが来ているか
   - どのマーケティングが効果的か

## 🆘 トラブルシューティング

### ゲームが表示されない
- ブラウザのコンソール（F12）でエラーを確認
- キャッシュをクリア（Ctrl + Shift + R）
- GitHub Pagesのデプロイ状況を確認

### 広告が表示されない
- AdSense審査に合格しているか確認
- 広告コードが正しく挿入されているか確認
- 広告ブロッカーを無効化
- 1時間待ってから再確認

### セーブが消える
- ブラウザのシークレットモードを使用していないか確認
- ブラウザの設定でCookieが有効か確認
- 別のブラウザで試す

## 🎉 次のステップ

1. **まずはデプロイ**
   - GitHub Pagesで公開

2. **AdSense申請**
   - 収益化の準備

3. **トラフィック獲得**
   - Reddit、Twitter、ゲームポータルに投稿

4. **継続的改善**
   - ユーザーフィードバックを収集
   - 新機能の追加
   - バランス調整

---

**成功を応援しています！🚀💰**

質問があれば、GitHubのIssuesで聞いてください。
