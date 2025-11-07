# 🎯 Google AdSense 統合ガイド

このゲームで収益化するための完全ガイドです。

## 📋 前提条件

1. **Google AdSenseアカウント**を持っていること
2. **ウェブサイトが公開されている**こと（GitHub Pages等）
3. AdSenseの**審査に合格**していること

## 🚀 ステップ1: Google AdSenseアカウントの作成

### 新規アカウント作成

1. [Google AdSense](https://www.google.com/adsense/)にアクセス
2. 「ご利用開始」をクリック
3. Googleアカウントでログイン
4. ウェブサイトのURLを入力（例: `https://username.github.io/game/`）
5. 国と利用規約に同意

### 審査のポイント

AdSense審査に合格するために：

- ✅ **オリジナルコンテンツ**: このゲームは完全オリジナルなのでOK
- ✅ **適切なコンテンツ量**: ゲームとして十分な内容
- ✅ **ナビゲーション**: README.mdにゲーム説明を追加済み
- ✅ **プライバシーポリシー**: 下記テンプレートを使用
- ✅ **お問い合わせページ**: READMEに含まれている
- ✅ **HTTPS**: GitHub Pagesは自動的にHTTPS対応

審査期間: 通常1日〜2週間

## 🔧 ステップ2: 広告コードの取得

### 自動広告コード

1. AdSenseダッシュボード → 「広告」→「サマリー」
2. 「サイトごと」タブを選択
3. サイトを追加（まだの場合）
4. 自動広告コードをコピー

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
     crossorigin="anonymous"></script>
```

### ディスプレイ広告ユニットの作成

より詳細な配置のために、広告ユニットを作成：

1. AdSenseダッシュボード → 「広告」→「広告ユニットごと」
2. 「ディスプレイ広告」を選択
3. 以下の3つの広告ユニットを作成：

#### 広告ユニット1: 上部バナー
- **名前**: `Game_Header_Banner`
- **タイプ**: ディスプレイ広告
- **推奨サイズ**: レスポンシブ or 728x90
- **コードをコピー**

#### 広告ユニット2: サイドバー
- **名前**: `Game_Sidebar_Rectangle`
- **タイプ**: ディスプレイ広告
- **推奨サイズ**: レスポンシブ or 300x250
- **コードをコピー**

#### 広告ユニット3: 下部バナー
- **名前**: `Game_Footer_Banner`
- **タイプ**: ディスプレイ広告
- **推奨サイズ**: レスポンシブ or 728x90
- **コードをコピー**

## 📝 ステップ3: コードの統合

### index.htmlの編集

#### 1. <head>タグ内に自動広告コードを追加

`index.html`の`<head>`セクションに以下を追加：

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Idle Empire Builder - 放置系帝国建設ゲーム</title>

    <!-- Google AdSense -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
         crossorigin="anonymous"></script>

    <link rel="stylesheet" href="css/style.css">
</head>
```

**⚠️ 重要**: `ca-pub-XXXXXXXXXX` を自分のパブリッシャーIDに置き換える

#### 2. 上部バナー広告

現在の広告プレースホルダーを置き換え：

```html
<!-- 元のコード -->
<div class="ad-container ad-top">
    <div class="ad-placeholder">
        <p style="text-align: center; color: #666;">広告スペース (728x90)</p>
    </div>
</div>

<!-- 以下に置き換え -->
<div class="ad-container ad-top">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
         crossorigin="anonymous"></script>
    <!-- Game_Header_Banner -->
    <ins class="adsbygoogle"
         style="display:block"
         data-ad-client="ca-pub-XXXXXXXXXX"
         data-ad-slot="1111111111"
         data-ad-format="auto"
         data-full-width-responsive="true"></ins>
    <script>
         (adsbygoogle = window.adsbygoogle || []).push({});
    </script>
</div>
```

#### 3. 中央広告（建物リスト下）

```html
<!-- 元のコード -->
<div class="ad-container ad-center">
    <div class="ad-placeholder">
        <p style="text-align: center; color: #666;">広告スペース (300x250)</p>
    </div>
</div>

<!-- 以下に置き換え -->
<div class="ad-container ad-center">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
         crossorigin="anonymous"></script>
    <!-- Game_Sidebar_Rectangle -->
    <ins class="adsbygoogle"
         style="display:block"
         data-ad-client="ca-pub-XXXXXXXXXX"
         data-ad-slot="2222222222"
         data-ad-format="auto"
         data-full-width-responsive="true"></ins>
    <script>
         (adsbygoogle = window.adsbygoogle || []).push({});
    </script>
</div>
```

#### 4. 下部バナー広告

```html
<!-- 元のコード -->
<div class="ad-container ad-bottom">
    <div class="ad-placeholder">
        <p style="text-align: center; color: #666;">広告スペース (728x90)</p>
    </div>
</div>

<!-- 以下に置き換え -->
<div class="ad-container ad-bottom">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
         crossorigin="anonymous"></script>
    <!-- Game_Footer_Banner -->
    <ins class="adsbygoogle"
         style="display:block"
         data-ad-client="ca-pub-XXXXXXXXXX"
         data-ad-slot="3333333333"
         data-ad-format="auto"
         data-full-width-responsive="true"></ins>
    <script>
         (adsbygoogle = window.adsbygoogle || []).push({});
    </script>
</div>
```

### 📌 置き換えるもの

- `ca-pub-XXXXXXXXXX` → 自分のパブリッシャーID
- `1111111111` → 上部バナーの広告スロットID
- `2222222222` → 中央広告の広告スロットID
- `3333333333` → 下部バナーの広告スロットID

## 🎨 ステップ4: プライバシーポリシーの追加

AdSense利用には**プライバシーポリシー**が必須です。

### privacy.htmlを作成

プロジェクトルートに`privacy.html`を作成し、以下の内容を貼り付け：

```html
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>プライバシーポリシー - Idle Empire Builder</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
            background: #f5f5f5;
        }
        h1 { color: #333; }
        h2 { color: #666; margin-top: 30px; }
        p { margin: 10px 0; }
    </style>
</head>
<body>
    <h1>プライバシーポリシー</h1>
    <p>最終更新日: 2025年1月1日</p>

    <h2>1. 広告について</h2>
    <p>当サイトでは、第三者配信の広告サービス（Google AdSense）を利用しています。このような広告配信事業者は、ユーザーの興味に応じた商品やサービスの広告を表示するため、当サイトや他サイトへのアクセスに関する情報（氏名、住所、メールアドレス、電話番号は含まれません）を使用することがあります。</p>

    <h2>2. Cookieについて</h2>
    <p>当サイトでは、広告配信のためにCookieを使用しています。Cookieを無効にする方法については、お使いのブラウザのヘルプをご覧ください。</p>

    <h2>3. 情報の保存</h2>
    <p>当ゲームは、ゲームの進行状況を保存するためにブラウザのローカルストレージを使用します。この情報は、お使いのブラウザ内にのみ保存され、外部に送信されることはありません。</p>

    <h2>4. お問い合わせ</h2>
    <p>プライバシーポリシーに関するご質問は、GitHubリポジトリのIssuesでお問い合わせください。</p>

    <p><a href="index.html">ゲームに戻る</a></p>
</body>
</html>
```

### index.htmlにリンクを追加

フッターにプライバシーポリシーへのリンクを追加：

```html
<footer class="game-footer">
    <p>© 2025 Idle Empire Builder | v1.0.0 | <a href="privacy.html" style="color: #8b5cf6;">プライバシーポリシー</a></p>
</footer>
```

## 🧪 ステップ5: テストとデプロイ

### ローカルテスト

1. 変更をコミット
2. GitHub Pagesにプッシュ
3. ブラウザでサイトを開く
4. 広告が表示されるか確認

⚠️ **注意**:
- 新しい広告ユニットは、表示されるまで最大1時間かかる場合があります
- 審査中は広告が表示されないか、空白になります
- 自分で広告を何度もクリックしないでください（アカウント停止のリスク）

### Chrome拡張機能でテスト

広告ブロッカーを無効にして確認してください。

開発者ツール（F12）でコンソールエラーを確認：
- AdSenseスクリプトが読み込まれているか
- エラーメッセージがないか

## 📊 ステップ6: 収益の確認

### AdSenseダッシュボード

1. [AdSenseダッシュボード](https://www.google.com/adsense/)にログイン
2. 「レポート」で収益を確認
3. 主な指標：
   - **ページビュー**: サイト訪問数
   - **表示回数**: 広告が表示された回数
   - **クリック数**: 広告がクリックされた回数
   - **CTR (Click-Through Rate)**: クリック率
   - **CPC (Cost Per Click)**: クリック単価
   - **RPM (Revenue Per Mille)**: 1000表示あたりの収益

### 収益を最大化するコツ

1. **トラフィックを増やす**
   - SEO最適化
   - SNSでシェア
   - ゲームポータルに投稿

2. **ユーザーエンゲージメントを高める**
   - ゲームバランスを調整
   - 新機能を追加
   - アップデートを継続

3. **広告配置の最適化**
   - ヒートマップツールで確認
   - A/Bテストを実施
   - ユーザーの邪魔にならない位置に配置

4. **ニッチ市場を狙う**
   - インクリメンタルゲームコミュニティ
   - 放置ゲーム好きのユーザー

## 🎯 収益予測ツール

### 基本的な計算式

```
月間収益 = (月間訪問者数 × 1人あたりのページビュー数 × 広告表示回数 / 1000) × RPM
```

### 例

- 月間訪問者数: 1,000人
- 1人あたりのページビュー: 5ページ
- 広告表示回数: 3個/ページ
- RPM: $5

```
月間収益 = (1,000 × 5 × 3 / 1000) × $5 = $75
```

### 目標設定

| 月間訪問者 | 予想収益（RPM=$3） | 予想収益（RPM=$7） |
|------------|-------------------|-------------------|
| 100人      | $5 - $10          | $10 - $25         |
| 500人      | $25 - $50         | $50 - $125        |
| 1,000人    | $50 - $100        | $100 - $250       |
| 5,000人    | $250 - $500       | $500 - $1,250     |
| 10,000人   | $500 - $1,000     | $1,000 - $2,500   |

## ⚠️ よくある問題と解決策

### 問題1: 広告が表示されない

**解決策**:
1. AdSense審査に合格しているか確認
2. パブリッシャーIDとスロットIDが正しいか確認
3. サイトがHTTPSで配信されているか確認
4. 広告ブロッカーを無効にしているか確認
5. 1時間待ってから再確認

### 問題2: 「このサイトは AdSense のプログラム ポリシーに準拠していないため、審査を完了できませんでした」

**解決策**:
1. プライバシーポリシーを追加
2. オリジナルコンテンツを確認
3. 不適切なコンテンツがないか確認
4. ナビゲーションを改善
5. 2週間後に再申請

### 問題3: RPMが低い

**解決策**:
1. より高単価なニッチを狙う
2. トラフィックの質を向上させる
3. 広告の配置を最適化
4. モバイル対応を強化

## 🚀 次のステップ

AdSense統合が完了したら：

1. **トラフィック獲得**
   - Reddit (`r/incremental_games`)
   - Twitter / X
   - ゲームポータルサイト

2. **ゲームの改善**
   - ユーザーフィードバックを収集
   - 新機能の追加
   - バグ修正

3. **収益化の多様化**
   - リワード広告の追加
   - プレミアムバージョンの検討
   - 寄付ボタンの追加

---

**成功を祈っています！💰**
