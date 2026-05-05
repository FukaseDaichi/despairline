# 絶望ライン コマンドボード 設計書

最終更新: 2026-05-06

このドキュメントは、現在のソースコードを正として整理した実装済み設計書である。

## 1. 概要

「絶望ライン コマンドボード」は、謎解きゲーム中に使用するコマンドボードを iPad Safari で操作するための PWA 風 Web アプリである。

プレイヤーは GM によって解放されたコマンドパネルだけを右側のパレットで確認できる。解放済みパネルは、左側の 1〜4 番スロットへドラッグ＆ドロップで最大 4 つまで配置できる。

画面全体は固定表示で、スクロールは右側のコマンドパネル一覧だけに限定する。

## 2. 技術スタック

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- `@dnd-kit/core`
- localStorage
- 静的エクスポート: `output: "export"`
- 配信想定: GitHub Pages
- 主対象端末: iPad Safari

主要設定:

- `next.config.ts`
  - `output: "export"`
  - `trailingSlash: true`
  - `images.unoptimized: true`
  - `NEXT_PUBLIC_BASE_PATH` が指定された場合、`basePath` と `assetPrefix` に反映する
- `app/layout.tsx`
  - アプリ名: `絶望ライン コマンドボード`
  - manifest: `/manifest.webmanifest`
  - Apple Web App 設定あり

## 3. 画面構成

### 3.1 全体

画面は `100dvh` 固定で表示する。`html`、`body`、`main` は全体スクロールを発生させない。

レイアウト:

- 上部: ヘッダー
- 左側: 配置スロット
- 右側: コマンドパネル

右側のコマンドパネルエリアだけ `overflow-y-auto` でスクロール可能とする。

### 3.2 ヘッダー

表示内容:

- 小見出し: `絶望ライン`
- タイトル: `コマンドボード`
- 右上: 設定アイコン

設定アイコンは通常の設定導線として見えるが、GM モードへ入るには 5 回タップが必要である。

### 3.3 配置スロット

左側に 1〜4 番のスロットを縦に並べる。

各スロット:

- 左: 黒い矢印型の番号ラベル
- 右: 白いカード状のドロップエリア
- 空の場合: `未配置`
- 配置済みの場合: `PlacedCommandCard` を表示

配置スロットの上部には `全解除` ボタンを配置する。`全解除` は盤面の配置状態と入力値を空にするが、GM のコマンド表示設定は消さない。

### 3.4 コマンドパネル

右側にコマンドパネル一覧を表示する。

初期状態では全コマンド非表示なので、右側には `未解放` と表示する。

GM 設定で表示が有効になったコマンドだけがパレットに表示される。

パレット上のコマンド:

- アイコン
- 名前
- 説明
- `改` バッジ
- 配置済みの場合は `配置中` 表示

同じコマンドは複数スロットに同時配置できない。配置済みコマンドはパレット上では disabled 表示になる。

## 4. GM モード

### 4.1 入口

ヘッダー右上の設定アイコンを 5 回タップすると、確認ダイアログを表示する。

確認ダイアログ:

- タイトル: `GMですか？`
- 注意文: `GM専用設定です。プレイヤーに見せない状態で操作してください。`
- ボタン:
  - `いいえ`
  - `はい`

`はい` を押した場合だけ GM 設定画面を開く。

### 4.2 GM 設定画面

GM 設定画面はモーダルとして表示する。

表示内容:

- タイトル: `GM設定`
- 表示中カウント: `表示中 n / 12`
- `戻る`
- `すべて表示`
- `すべて非表示`
- `全データリセット`
- 12 コマンド分のチェックボックス

各コマンドはチェック ON でプレイヤー画面のパレットに表示、OFF で非表示にする。

### 4.3 全データリセット

`全データリセット` は `window.confirm` で確認した後、以下をすべて初期化する。

- 配置スロット
- 配置後入力値
- GM の表示/非表示設定

初期化後、GM 設定画面を閉じる。

## 5. コマンド定義

コマンド定義は [data/commands.ts](/Users/fukasedaichi/git/despairline/data/commands.ts) の配列で管理する。

型:

```ts
type Command = {
  id: string;
  baseId: "door" | "collect" | "fan" | "carpet" | "gas" | "sprinkler";
  name: string;
  description: string;
  iconKey: CommandBaseId;
  variant: "normal" | "kai";
};
```

通常版 6 種と、それを元にした `改` 版 6 種を合わせて 12 種類を持つ。

| No. | id | 名前 | 説明 | variant |
| --- | --- | --- | --- | --- |
| 1 | `door` | どこからでもドア | 地図に○をつけた部屋のドアをすべて開ける | normal |
| 2 | `collect` | ニャンボット | 指定した部屋の指定した物を取りに行く | normal |
| 3 | `fan` | そよ風扇風機 | 指定座標のそよ風扇風機をONにする | normal |
| 4 | `carpet` | でんげきカーペット | 指定座標のでんげきカーペットをONにする | normal |
| 5 | `gas` | すいみんガス噴射装置 | すいみんガス噴射装置をONにする | normal |
| 6 | `sprinkler` | べたべたスプリンクラー | 指定座標のべたべたスプリンクラーをONにする | normal |
| 7 | `door-kai` | どこからでもドア | 地図に○をつけた部屋のドアをすべて開ける | kai |
| 8 | `collect-kai` | ニャンボット | 指定した部屋の指定した物を取りに行く | kai |
| 9 | `fan-kai` | そよ風扇風機 | 指定座標のそよ風扇風機をONにする | kai |
| 10 | `carpet-kai` | でんげきカーペット | 指定座標のでんげきカーペットをONにする | kai |
| 11 | `gas-kai` | すいみんガス噴射装置 | すいみんガス噴射装置をONにする | kai |
| 12 | `sprinkler-kai` | べたべたスプリンクラー | 指定座標のべたべたスプリンクラーをONにする | kai |

`改` 版は名前には `改` を含めず、UI 側で赤い `改` バッジとして表示する。

## 6. 配置後カード

スロットに配置されたコマンドは、パレットカードではなく `PlacedCommandCard` として表示する。

配置後カードは参考画像に近い命令文形式で、左にアイコン、右に白い丸みのある命令文エリアを持つ。

`改` バッジはアイコンの下に表示する。

### 6.1 入力欄

配置後、一部のコマンドだけ入力欄を持つ。

| baseId | コマンド | 入力欄 |
| --- | --- | --- |
| `door` | どこからでもドア | なし |
| `collect` | ニャンボット | `room`: 部屋名、`item`: 物の名前 |
| `fan` | そよ風扇風機 | `x`: 座標アルファベット、`y`: 座標数字 |
| `carpet` | でんげきカーペット | `x`: 座標アルファベット、`y`: 座標数字 |
| `gas` | すいみんガス噴射装置 | なし |
| `sprinkler` | べたべたスプリンクラー | `x`: 座標アルファベット、`y`: 座標数字 |

座標アルファベットは入力時に大文字化する。座標数字は `inputMode="numeric"` を指定する。

入力欄の `pointerdown` は DnD と競合しないよう `stopPropagation()` する。

## 7. 状態管理

状態は `CommandBoard` が保持する。

### 7.1 スロット状態

```ts
export const SLOT_IDS = ["slot-1", "slot-2", "slot-3", "slot-4"] as const;
type SlotId = (typeof SLOT_IDS)[number];
type BoardState = Record<SlotId, string | null>;
```

初期値:

```json
{
  "slot-1": null,
  "slot-2": null,
  "slot-3": null,
  "slot-4": null
}
```

### 7.2 入力値

```ts
type CommandInputValues = Record<string, string>;
type BoardInputState = Record<SlotId, CommandInputValues>;
```

初期値:

```json
{
  "slot-1": {},
  "slot-2": {},
  "slot-3": {},
  "slot-4": {}
}
```

### 7.3 GM 表示設定

```ts
type CommandVisibilityState = Record<string, boolean>;
```

初期値は全コマンド `false`。つまりプレイヤー画面のコマンドパネルは 0 件表示で開始する。

## 8. 永続化

永続化は [lib/storage.ts](/Users/fukasedaichi/git/despairline/lib/storage.ts) に集約する。

### 8.1 盤面データ

保存キー:

```txt
despairline-command-board:v1
```

保存値:

```json
{
  "slots": {
    "slot-1": "collect",
    "slot-2": null,
    "slot-3": "fan-kai",
    "slot-4": null
  },
  "inputs": {
    "slot-1": {
      "room": "101",
      "item": "鍵"
    },
    "slot-2": {},
    "slot-3": {
      "x": "A",
      "y": "2"
    },
    "slot-4": {}
  }
}
```

`normalizeBoardState` は以下を補正する。

- 不正な slot id は無視する。
- 存在しない command id は無視する。
- 重複 command id は先に現れたスロットだけを有効にする。
- 旧形式の `Record<SlotId, string | null>` も読み取れる。

`normalizeBoardInputs` は文字列値だけを復元する。

### 8.2 GM 表示設定

保存キー:

```txt
despairline-command-board:gm:v1
```

保存値:

```json
{
  "door": true,
  "collect": false,
  "fan": false
}
```

未定義の command id は `false` として扱う。

### 8.3 リセット

`clearStoredBoardData()` は以下の 2 キーを削除する。

- `despairline-command-board:v1`
- `despairline-command-board:gm:v1`

## 9. ドラッグ＆ドロップ

DnD は `@dnd-kit/core` を使用する。

`DndContext`:

- `id`: `command-board-dnd`
- collision detection: `pointerWithin` を優先し、なければ `closestCenter`
- mouse sensor: `distance: 6`
- touch sensor: `delay: 80`, `tolerance: 8`

### 9.1 ドラッグ元

- パレット上の `DraggableCommandPanel`
- スロット内の配置済みカード

ドラッグデータ:

```ts
type DragSourceData = {
  type: "palette" | "slot";
  commandId: string;
  fromSlotId?: SlotId;
};
```

### 9.2 ドロップ先

- `slot-1` 〜 `slot-4`
- `remove-zone`

`remove-zone` は右側のコマンドパネル全体である。専用の `外す` ボタンは表示しない。

### 9.3 挙動

- パレットから空スロットへドロップ: 配置する。
- パレットから配置済みスロットへドロップ: 対象スロットを置き換え、入力値を空にする。
- すでに別スロットにある同じコマンドをパレットからドロップ: 既存スロットを空にして移動先に配置する。
- スロットから空スロットへドロップ: コマンドと入力値を移動する。
- スロットから配置済みスロットへドロップ: コマンドと入力値を入れ替える。
- スロットから `remove-zone` へドロップ: 元スロットを空にし、入力値も空にする。
- ドロップ不可エリアで離した場合: 変更しない。

### 9.4 タッチ操作

- スロット内ドラッグ要素: `touch-action: none`
- パレット内ドラッグ要素: `touch-action: pan-y`
- 右パレットは縦スクロールとドラッグの両立を優先する。
- 入力欄は DnD の pointer event と競合しないようにする。

## 10. コンポーネント構成

### 10.1 `CommandBoard`

ファイル: [components/CommandBoard.tsx](/Users/fukasedaichi/git/despairline/components/CommandBoard.tsx)

責務:

- DnD context の提供
- スロット状態、入力値、GM 表示設定の保持
- localStorage への保存と復元
- ドラッグ開始/終了処理
- GM 確認ダイアログと GM 設定モーダルの制御
- レイアウト全体の構成

### 10.2 `CommandSlot`

ファイル: [components/CommandSlot.tsx](/Users/fukasedaichi/git/despairline/components/CommandSlot.tsx)

責務:

- 1 スロット分の番号ラベルとドロップ領域を表示
- 配置済みカードのドラッグ元を提供
- `PlacedCommandCard` へ入力値変更ハンドラを渡す

### 10.3 `PlacedCommandCard`

ファイル: [components/PlacedCommandCard.tsx](/Users/fukasedaichi/git/despairline/components/PlacedCommandCard.tsx)

責務:

- 配置後専用の命令文カードを表示
- 入力欄が必要なコマンドだけ入力 UI を表示
- `改` バッジをアイコン下に表示

### 10.4 `CommandPalette`

ファイル: [components/CommandPalette.tsx](/Users/fukasedaichi/git/despairline/components/CommandPalette.tsx)

責務:

- GM により表示許可されたコマンド一覧を表示
- コマンド未解放時に `未解放` を表示
- `remove-zone` を提供
- 配置済みコマンドを disabled 表示にする

### 10.5 `CommandPanel`

ファイル: [components/CommandPanel.tsx](/Users/fukasedaichi/git/despairline/components/CommandPanel.tsx)

責務:

- パレット用コマンドカードを表示
- DnD の draggable を提供
- DragOverlay 用カード表示にも使う

### 10.6 `CommandIcon`

ファイル: [components/CommandIcon.tsx](/Users/fukasedaichi/git/despairline/components/CommandIcon.tsx)

責務:

- 6 種類のドット絵風 SVG アイコンを表示
- `size`: `sm`、`md`、`lg`

### 10.7 `GMConfirmDialog`

ファイル: [components/GMConfirmDialog.tsx](/Users/fukasedaichi/git/despairline/components/GMConfirmDialog.tsx)

責務:

- GM モードへ入る前の確認 UI

### 10.8 `GMSettingsModal`

ファイル: [components/GMSettingsModal.tsx](/Users/fukasedaichi/git/despairline/components/GMSettingsModal.tsx)

責務:

- コマンド表示/非表示設定
- 表示中カウント
- すべて表示/非表示
- 全データリセット

## 11. ディレクトリ構成

```txt
/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    CommandBoard.tsx
    CommandIcon.tsx
    CommandPalette.tsx
    CommandPanel.tsx
    CommandSlot.tsx
    GMConfirmDialog.tsx
    GMSettingsModal.tsx
    PlacedCommandCard.tsx
  data/
    commands.ts
  docs/
    command-board-spec.md
  lib/
    storage.ts
  public/
    favicon.svg
    manifest.webmanifest
    icons/
      apple-touch-icon.png
      apple-touch-icon.svg
      icon-192.png
      icon-512.png
      icon.svg
      maskable-icon.svg
  types/
    command.ts
  next.config.ts
  package.json
  postcss.config.mjs
  README.md
  tsconfig.json
```

## 12. PWA 風設定

manifest:

- `name`: `絶望ライン コマンドボード`
- `short_name`: `コマンドボード`
- `start_url`: `.`
- `scope`: `.`
- `display`: `standalone`
- `orientation`: `any`
- `theme_color`: `#111111`
- `background_color`: `#dedede`

アイコン:

- `public/icons/icon-192.png`
- `public/icons/icon-512.png`
- `public/icons/icon.svg`
- `public/icons/maskable-icon.svg`
- `public/icons/apple-touch-icon.png`

Service Worker は現時点では実装していない。

## 13. GitHub Pages

静的ビルド:

```bash
npm run build
```

GitHub Pages project site などサブパス配信の場合:

```bash
NEXT_PUBLIC_BASE_PATH=/despairline npm run build
```

成果物は `out/` に出力される。

## 14. 受け入れ条件

現行実装の受け入れ条件:

- 画面全体がスクロールしない。
- 右側のコマンドパネルエリアだけがスクロールする。
- 初期状態ではコマンドパネルが 0 件で、`未解放` が表示される。
- 設定アイコン 5 回タップで `GMですか？` 確認が表示される。
- `はい` で GM 設定画面が開く。
- GM 設定で各コマンドの表示/非表示を切り替えられる。
- GM 設定に `すべて表示`、`すべて非表示`、`全データリセット` がある。
- 表示許可されたコマンドだけがパレットに表示される。
- パレットから 1〜4 番スロットへドラッグ＆ドロップできる。
- 配置済みコマンドを別スロットへ移動、入れ替えできる。
- 配置済みコマンドを右側のコマンドパネルへドロップして解除できる。
- 同じコマンドが複数スロットに同時配置されない。
- `どこからでもドア` は配置後入力欄を持たない。
- `ニャンボット` は `部屋名` と `物の名前` を入力できる。
- `そよ風扇風機`、`でんげきカーペット`、`べたべたスプリンクラー` は座標を入力できる。
- 盤面、入力値、GM 表示設定が localStorage に保存される。
- `npm run build` が成功し、静的エクスポートできる。

## 15. 今後の拡張候補

- GM 設定へ入る操作のタイムアウト制御
- GM 設定のエクスポート/インポート
- Service Worker による完全オフライン対応
- タップ選択方式による DnD 代替操作
- 実画像素材へのアイコン差し替え
