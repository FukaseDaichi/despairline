# 絶望ライン コマンドボード

謎解きゲーム用のコマンドボードを iPad Safari で操作するための Next.js 製 PWA 風 Web アプリです。

## 主な機能

- 12 種類のコマンドパネルを表示
- 1〜4 番スロットへのドラッグ＆ドロップ配置
- 配置済みパネルの移動、入れ替え、右パネルへのドロップ解除、全解除
- 同じコマンドの重複配置を防止
- localStorage による配置状態の保存と復元
- ホーム画面追加向け manifest / icon 設定
- `output: "export"` による静的エクスポート

## セットアップ

```bash
npm install
```

## 開発

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開きます。

## 静的ビルド

```bash
npm run build
```

静的ファイルは `out/` に出力されます。

ローカルで出力結果を確認する場合:

```bash
npm run preview
```

## GitHub Pages へのデプロイ

リポジトリ名が `despairline` の GitHub Pages project site として配信する場合は、base path を指定してビルドします。

```bash
NEXT_PUBLIC_BASE_PATH=/despairline npm run build
```

生成された `out/` の内容を GitHub Pages の公開対象にします。

GitHub Actions を使う場合は、ビルドステップで同じ環境変数を指定してください。独自ドメインや user/organization site のルート配信では、`NEXT_PUBLIC_BASE_PATH` は不要です。

## 実装メモ

- コマンド定義は [data/commands.ts](/Users/fukasedaichi/git/despairline/data/commands.ts) に集約しています。
- スロット状態と保存処理は [lib/storage.ts](/Users/fukasedaichi/git/despairline/lib/storage.ts) に分離しています。
- DnD は `@dnd-kit/core` を使用しています。
- iPad Safari のタッチ操作を想定し、ドラッグ対象には `touch-action` 系の制御を入れています。
