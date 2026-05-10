# Dot Editor — ドット絵エディタ

Vite + React + TypeScript で作ったブラウザ動作のドット絵エディタです。

## 機能

- **グリッドサイズ**: 16×16 / 16×24 / 32×32 / 48×48
- **ズーム**: 8〜32px（スライダー）
- **ツール**: ペン（ドラッグ連続描画）・塗りつぶし（フラッドフィル）・消しゴム
- **カラーパレット**: 固定28色 + カスタムカラーピッカー
- **元に戻す / やり直す**: 最大30手（Ctrl+Z / Ctrl+Y）
- **クリア**

## ローカル開発

```bash
npm install
npm run dev
```

## Vercel へのデプロイ

### 方法1: Vercel CLI

```bash
npm i -g vercel
vercel
```

対話形式でプロジェクト設定が始まります。  
ビルドコマンド `npm run build`、出力ディレクトリ `dist` を選択してください。

### 方法2: GitHub 連携（推奨）

1. このリポジトリを GitHub に push する  
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. [vercel.com](https://vercel.com) にアクセスし、**Add New Project** から該当リポジトリをインポート

3. Framework Preset が **Vite** と自動検出されることを確認して **Deploy**

4. 以後、`main` ブランチへの push で自動デプロイされます

### 環境変数

特別な環境変数は不要です。
