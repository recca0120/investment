# investment

給股市新手的投資課程網站，以及投資輔助系統的開發 repo。

📖 網站：https://recca0120.github.io/investment/

> ⚠️ 本 repo 內容供學習使用，不構成任何投資建議。

## 目錄

| 位置 | 內容 |
|---|---|
| [`public/`](public/) | 課程網站「投資學習地圖」 |
| [`src/invest/`](src/invest/) | Python 投資輔助系統 |
| [`docs/log/`](docs/log/) | 每次討論的紀錄 |
| [`docs/decisions/`](docs/decisions/) | 已做出的決定 |
| [Issues](https://github.com/recca0120/investment/issues) | 待研究、待決定、待開發事項 |
| [Projects](https://github.com/users/recca0120/projects/3) | 任務看板 |

## 投資學習地圖

共 29 站，每站有短文、可調整的試算和三題測驗，進度存在瀏覽器裡。

| 路線 | 站數 | 內容 |
|---|---|---|
| 基本觀念 | 8 | 安全墊、通膨、風險、複利、資產、分散、成本、防詐 |
| ETF | 5 | 什麼是 ETF、指數、費用與價差、配息、定期定額 |
| 台股 | 5 | 開戶下單、交易規則、財報、估價、股利與稅 |
| 美股 | 5 | 市場、開戶管道、匯率、美國 ETF、跨國稅務 |
| 程式交易 | 6 | Python、行情資料、規則、回測、模擬、上線前檢查 |

稅費與交易規則查核日是 2026-12-24，使用前請以官方公告為準。

```bash
npm install
npm run dev    # http://localhost:4322/investment/
npm test       # 用本機 Chrome 實際走過每一站
```

2026-12-24 以前的知識文章、名詞解釋和網頁回測器已移出網站（[決策 0010](docs/decisions/0010-course-site.md)），可以在 [GitHub 紀錄](https://github.com/recca0120/investment/tree/e835578a04021a2a5c73706515856fec2cef154b/docs)看到。

## 投資輔助系統

定期定額回測器，用 FinMind 的真實股價計算，在本機執行：

```bash
uv sync                                  # 安裝相依套件
uv run streamlit run src/invest/app.py   # 啟動定期定額回測器
uv run pytest                            # 執行測試（不含需要連網的契約測試）
uv run pytest -m contract                # 執行契約測試（連網，驗證 FinMind 與 yfinance）
```

## Roadmap

- [x] 決定網站框架：Astro Starlight（見 [0002](docs/decisions/0002-site-framework.md)）
- [x] 研究新版 Astro／Starlight 並寫成 skill
- [x] 建立 Starlight 網站並部署到 GitHub Pages
- [x] 選定個人入門方案：先練習 3 個月（見 [0007](docs/decisions/0007-starter-plan.md)）
- [x] 系統：定期定額回測器（本機 Streamlit）
- [x] 網站改成互動課程（見 [0010](docs/decisions/0010-course-site.md)）
- [ ] 系統：持股追蹤（[#6](https://github.com/recca0120/investment/issues/6)，開戶有第一筆紀錄後開始）
- [ ] 系統：ETF／個股比較器（[#30](https://github.com/recca0120/investment/issues/30)）
- [ ] 系統：再平衡提醒（[#31](https://github.com/recca0120/investment/issues/31)）
- [ ] 系統：成本與稅試算（[#32](https://github.com/recca0120/investment/issues/32)）
