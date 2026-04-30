# 週間学習スケジュール表ジェネレーター（Mock）

React + TypeScript + Vite で作成した、予備校生向けの週単位スケジュール作成モックです。  
生徒情報と授業情報を入力すると、週単位の横長プレビューを表示し、`.xlsx` をブラウザからダウンロードできます。

## セットアップ方法

```bash
npm install
```

## 起動方法

```bash
npm run dev
```

ブラウザで表示された URL を開くと、サンプルデータ入りの画面が表示されます。

## Excel出力方法

1. 生徒情報・授業情報を入力（または初期サンプルをそのまま利用）
2. 「Excelをダウンロード (.xlsx)」をクリック
3. `週間学習スケジュール_生徒名_YYYYMMDD.xlsx` 形式で保存

## 現在の renderer について

- 現時点は `mock renderer` を使用しています。
- 実体は `src/renderers/excel/mockWeeklyScheduleRenderer.ts` です。
- ExcelJS を使ってタイトル、生徒情報欄、週ヘッダー、対象週セル塗りつぶし、罫線などを生成しています。

## 将来 template-based renderer へ差し替える変更ポイント

1. `src/renderers/excel/templateBasedWeeklyScheduleRenderer.ts` を実装する
2. `src/renderers/excel/index.ts` の `mode` を `template` で呼び出す
3. UI (`src/App.tsx`) は `renderWeeklyScheduleExcel()` 呼び出しを維持し、mode 切替のみ行う
4. 入力データは `WeeklyScheduleExcelRenderInput` を共通利用するため、`scheduleGenerator` やフォーム側の変更を最小化できる

## 主なディレクトリ構成

- `src/types/schedule.ts`: 型定義
- `src/lib/dateUtils.ts`: 日付ユーティリティ（月曜始まり定数を含む）
- `src/lib/scheduleGenerator.ts`: 週配列生成と授業→週マッピング
- `src/components/StudentForm.tsx`: 生徒情報フォーム
- `src/components/CourseForm.tsx`: 授業情報フォーム（複数）
- `src/components/WeeklySchedulePreview.tsx`: 横長プレビュー
- `src/renderers/excel/*`: Excel 出力 renderer 群
