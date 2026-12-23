# 潛水艇收益分配所

FF14 公會潛水艇收益計算與 Markdown 公告產生工具。

公告模板會在編輯後自動儲存至瀏覽器的 `localStorage`，下次開啟時會載入上次使用的模板。

## 開始使用

```bash
npm install
npm run dev
```

## 驗證

```bash
npm test
npm run build
```

## GitHub Pages 部署

網站：[潛水艇收益分配所](https://regg408.github.io/ff14-fc-submarine/)

先在 GitHub repository 的 **Settings → Pages** 將部署來源設為 **GitHub Actions**。
之後推送至 `main` 分支時，`.github/workflows/deploy.yml` 會自動測試、建置並部署網站；
部署完成後可在 Pages 設定頁查看網站網址。

## 公告模板代碼

通用代碼：`{total-price}`、`{member-count}`、`{share-price}`、`{remaining-price}`、`{rounding-unit}`。
分紅設定代碼：`{bonus-percentage}`、`{distribution-pool}`、`{guild-fund}`。

每項物品有三種代碼，將下方物品代碼代入 `{item-id-price}`、`{item-id-count}` 或
`{item-id-total-price}`：

| 物品 | 代碼 |
| --- | --- |
| 沉船耳飾 | `salvaged-earring` |
| 沉船項鍊 | `salvaged-necklace` |
| 沉船戒指 | `salvaged-ring` |
| 沉船手鐲 | `salvaged-bracelet` |
| 上等沉船耳飾 | `extravagant-salvaged-earring` |
| 上等沉船項鍊 | `extravagant-salvaged-necklace` |
| 上等沉船戒指 | `extravagant-salvaged-ring` |
| 上等沉船手鐲 | `extravagant-salvaged-bracelet` |
