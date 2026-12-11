# 交接任務：套用「薇光自動化」官網到這個 AI Studio 專案

## 任務
從 GitHub 下載已完成的官網程式碼，套用到目前這個專案（TanStack Start + React + Tailwind v4 範本）。
官網已經寫好並編譯測試過，**請照原樣套用，不要重新設計或改寫內容。**

## 來源
- 倉庫（公開）：https://github.com/viviclass/viviclass.github.io
- 資料夾：`weiguang-ai-studio/`
- 瀏覽：https://github.com/viviclass/viviclass.github.io/tree/main/weiguang-ai-studio

## 要做的事：只取代這 3 個檔案
用下面網址的原始內容，**整個取代**本專案中同路徑的檔案：

| 本專案檔案 | 原始內容網址 |
| --- | --- |
| `src/routes/index.tsx` | https://raw.githubusercontent.com/viviclass/viviclass.github.io/main/weiguang-ai-studio/src/routes/index.tsx |
| `src/routes/__root.tsx` | https://raw.githubusercontent.com/viviclass/viviclass.github.io/main/weiguang-ai-studio/src/routes/__root.tsx |
| `src/styles.css` | https://raw.githubusercontent.com/viviclass/viviclass.github.io/main/weiguang-ai-studio/src/styles.css |

## 不要做的事
- 不要改動其他檔案（`package.json`、`vite.config.ts`、`src/components/ui/*`、`src/lib/*`、`routeTree.gen.ts` 等都維持原樣）。
- 不要新增套件，這 3 個檔案只用到範本已有的 `@tanstack/react-router` 和 `react`。
- 不要把官網樣式改寫成 Tailwind class：官網樣式全部包在 `.vg` 底下、接在 `styles.css` 最後面，這是刻意的，才能維持原設計又不影響內建元件。
- 頁面上的可見文字**不可出現 GoHighLevel 或 IdealFlow**，品牌只叫「薇光自動化」，全站繁體中文（台灣）。
- 不要捏造見證、數據或價格；有桃紅虛線框標示「待確認」的地方保持原樣。

## 完成後請確認
1. 預覽首頁 `/` 能正常顯示：頂部選單、首屏標題「你專心教課，招生、開課、追蹤交給自動化。」、桃紅色自動化流程線、課程系統、功能模組、說明會報名表、關於 ViVi 老師、常見問題、頁尾。
2. 瀏覽器分頁標題是「薇光自動化 AI 行銷自動化」。
3. 報名表：空白送出會顯示錯誤提示；填好後顯示「收到你的報名了！」。
4. 主控台沒有錯誤。

## 備註
- 品牌名稱在 `src/routes/index.tsx` 最上方 `const BRAND = "薇光自動化";`，改這一行全站同步。
- 報名表目前只做前端驗證，**尚未儲存資料**。之後若要串接表單，再另外交代，這次不用做。
