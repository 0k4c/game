# 🏰 Idle Empire Builder

クリックと放置で巨大な帝国を築く、中毒性抜群の無料ブラウザゲーム！

## 🎮 ゲームの特徴

- **簡単操作**: クリックだけで遊べる直感的なゲームプレイ
- **12種類の建物**: 農民から反物質炉まで、多彩な建物で自動生産
- **戦略的アップグレード**: 13種類以上のアップグレードで効率化
- **プレステージシステム**: リセットして永続的なボーナスを獲得
- **オフライン収益**: ゲームを閉じていても最大24時間分の収益
- **自動セーブ**: 30秒ごとに自動保存、進捗が失われない
- **レスポンシブデザイン**: PC・タブレット・スマホ対応

## 🚀 クイックスタート

### ローカルで実行

```bash
# リポジトリをクローン
git clone <repository-url>
cd game

# ブラウザでindex.htmlを開く
open index.html
# または
python -m http.server 8000
# ブラウザで http://localhost:8000 にアクセス
```

### オンラインでプレイ

GitHub Pagesでホストされています: [プレイする](#)

## 📊 収益化戦略

### 1. Google AdSense 統合

#### 準備
1. [Google AdSense](https://www.google.com/adsense/)でアカウント作成
2. サイトを登録して審査を通過
3. 広告ユニットを作成

#### 広告の配置場所
このゲームには3つの広告スペースがあります：

- **上部バナー** (728x90): ゲーム開始時に必ず目に入る
- **中央広告** (300x250): 建物リストの下部
- **下部バナー** (728x90): フッター上部

#### 統合手順

`index.html` の広告プレースホルダーを以下のように置き換えます：

```html
<!-- 例: 上部バナー -->
<div class="ad-container ad-top">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
         crossorigin="anonymous"></script>
    <ins class="adsbygoogle"
         style="display:block"
         data-ad-client="ca-pub-XXXXXXXXXX"
         data-ad-slot="YYYYYYYYYY"
         data-ad-format="auto"
         data-full-width-responsive="true"></ins>
    <script>
         (adsbygoogle = window.adsbygoogle || []).push({});
    </script>
</div>
```

### 2. 収益最大化のコツ

#### ゲームデザイン面
- ✅ **プレイ時間を長くする**: 放置系なので自然と広告表示回数が増える
- ✅ **バランス調整**: プレステージまでの時間を適切に設定
- ✅ **リワード広告**: 将来的に「広告を見て2倍ボーナス」機能を追加可能

#### マーケティング面
- SNSでシェア機能を追加
- ゲームポータルサイトに投稿（Kongregate、Newgroundsなど）
- YouTubeでゲームプレイ動画を投稿
- Redditのインクリメンタルゲームコミュニティに投稿

### 3. 予想収益

**前提条件**:
- デイリーユーザー: 100人
- 平均プレイ時間: 30分
- 広告表示回数: 10回/ユーザー
- CPM (1000回表示あたりの収益): $1-5

**計算**:
- 月間広告表示: 100人 × 30日 × 10回 = 30,000回
- 月間収益: $30 - $150 (約¥4,500 - ¥22,500)

**1000ユーザーなら**:
- 月間収益: $300 - $1,500 (約¥45,000 - ¥225,000)

## 🌐 デプロイ方法

### GitHub Pages (無料・推奨)

1. **リポジトリ作成**
```bash
git init
git add .
git commit -m "Initial commit: Idle Empire Builder"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **GitHub Pagesを有効化**
- GitHubリポジトリの Settings → Pages
- Source: "Deploy from a branch"
- Branch: "main" / "(root)"
- Save

3. **5分後にアクセス可能**
- URL: `https://<username>.github.io/<repository-name>/`

### Netlify (無料)

1. [Netlify](https://www.netlify.com/)でアカウント作成
2. "New site from Git"を選択
3. リポジトリを選択
4. デプロイ設定はデフォルトのまま
5. "Deploy site"をクリック

### Vercel (無料)

```bash
# Vercel CLIをインストール
npm i -g vercel

# デプロイ
vercel

# プロダクションデプロイ
vercel --prod
```

## 🛠️ カスタマイズ

### ゲームバランス調整

`js/game.js` で以下を変更できます：

```javascript
// 建物のコスト倍率
costMultiplier: 1.15  // 数値を上げると購入が困難に

// プレステージの条件
return gameState.totalGoldEarned >= 100000000000; // 必要ゴールド量

// プレステージボーナス
return gameState.prestigePoints * 0.1; // 10%ずつ増加
```

### 新しい建物の追加

```javascript
{
    id: 'new_building',
    name: '新しい建物',
    icon: '🏢',
    baseCost: 1000000,
    baseProduction: 5000,
    costMultiplier: 1.15,
    description: '説明文'
}
```

### 新しいアップグレードの追加

```javascript
{
    id: 'new_upgrade',
    name: 'アップグレード名',
    icon: '✨',
    cost: 50000,
    description: '効果説明',
    type: 'production', // 'click', 'production', 'building'
    value: 0.5, // 50%増加
    requirement: () => gameState.goldPerSecond >= 1000
}
```

## 📈 今後の改善案

### 機能追加
- [ ] リワード広告（広告を見て2倍ボーナス）
- [ ] 実績システム
- [ ] ランキング機能（サーバー必要）
- [ ] イベントシステム（期間限定ボーナス）
- [ ] サウンドエフェクト
- [ ] パーティクルエフェクト
- [ ] モバイルアプリ化（Cordova/Capacitor）

### 収益化強化
- [ ] プレミアムバージョン（広告なし）
- [ ] 寄付ボタン（Buy me a coffee）
- [ ] スキン課金
- [ ] スピードアップ課金

### マーケティング
- [ ] SNSシェア機能
- [ ] OGP設定（SNSでのプレビュー）
- [ ] SEO最適化
- [ ] 多言語対応

## 🎨 技術スタック

- **フロントエンド**: Pure HTML5/CSS3/JavaScript (フレームワーク不要)
- **ストレージ**: LocalStorage (サーバー不要)
- **ホスティング**: GitHub Pages / Netlify / Vercel (無料)
- **広告**: Google AdSense

## 📝 ライセンス

MIT License - 自由に改変・商用利用可能

## 🤝 貢献

Pull Requestsを歓迎します！

## 📧 お問い合わせ

バグ報告や機能リクエストはIssuesでお願いします。

---

**楽しんでプレイしてください！そして、収益化を成功させましょう！💰**
