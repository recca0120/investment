# CLAUDE.md

本 repo 是使用者（股市新手）與 Claude 一起學習投資、整理知識、開發投資輔助系統的地方。

## 基本資訊

- GitHub repo：`recca0120/investment`（public）
- 本機路徑：`/Users/recca0120/PycharmProjects/investment`
- 使用者背景：股市新手、會寫程式（Python）、以台灣市場為主
- 溝通語言：繁體中文；技術名詞與程式識別字保留原文

## GitHub 帳號規則（重要）

- 本機 `gh` 預設 active 帳號不是 recca0120，**所有 `gh` 指令都要指定帳號**：
  - `GH_TOKEN=$(gh auth token -u recca0120) gh <command>`
- 不要執行 `gh auth switch`（會影響使用者其他專案）
- `git push` 走 SSH，已是 recca0120 身分，可直接使用
- GitHub Projects（board）需要 `project` scope；若權限不足，請使用者執行：
  - `! gh auth switch -u recca0120 && gh auth refresh -h github.com -s project,read:project`
  - `gh auth refresh` 沒有 `-u` 參數，只能對 active 帳號操作，所以要先 switch
  - 完成後提醒使用者自行切回原本的帳號；不要在 repo 中寫出其他帳號名稱

## 內容放置規則：什麼東西放哪裡

- `public/`：**課程網站「投資學習地圖」**（見 `docs/decisions/0010-course-site.md`），https://recca0120.github.io/investment/
  - 靜態 HTML 和 JavaScript，沒有 build；`index.html` 放樣式和載入順序，`js/app.js` 放畫面、進度和測驗
  - 課程內容：`js/content.js`（基本觀念、路線、共用的稅費資料 `FACTS`）、`etf.js`、`tw.js`、`us.js`、`algo.js`、`broker-api.js`；`verify.js` 是查核後的更正，會覆寫前面同名的 `FACTS`
  - 課程 `id` 是進度的鍵，不可改；改課文時保持白話，術語當場解釋
  - 更新稅費時附來源網址，並同步改 `index.html` 和 `js/app.js` 裡的查核日
  - 本機：`npm run dev`；測試：`npm test`（`tests/site/`，用本機 Chrome 走過每一站）；需要 Node 22.18 以上
  - push 到 main 後由 `.github/workflows/site.yml` 測試並自動部署；PR 只跑測試
  - 改外觀、版面、互動前先讀 `site-design` skill
- `site/lib/schemas.ts`：Python 與網站交換資料的格式（zod）；改了之後執行 `npm run schemas`，會產生 `schemas/*.schema.json` 和 `src/invest/schemas/`（Pydantic，不要手改），見 `docs/decisions/0009-shared-schema.md`
- 文件之間用相對路徑連結，GitHub 上要點得到（`npm test` 會檢查）
- `docs/log/`：**每次討論的紀錄**（原始脈絡）
  - 檔名 `YYYY-MM-DD-主題.md`，同一天多次討論加後綴
  - 記錄：使用者問了什麼、結論、待辦、產生了哪些 issue
  - 討論結束時，把可沉澱的知識同步更新到課程
- `docs/decisions/`：**已做出的決定**（ADR 風格）
  - 檔名 `NNNN-決策標題.md`，內容：背景、選項、決定、理由
  - 對應的 decision issue 關閉時要寫一份
- `private/`：**真實持股、金額、帳戶資訊**，已在 `.gitignore`，絕不 commit
- `src/invest/`、`tests/`：Python 系統（uv 管理）
  - `uv run streamlit run src/invest/app.py`：回測器；`uv run pytest`：測試；`uv run pytest -m contract`：連網契約測試
  - 依賴組裝在 `src/invest/container.py`；資料快取在 `data/cache/`（不進 git）
  - FinMind token（選用）放 `.env` 的 `FINMIND_TOKEN`，不 commit

## Issue 規則

- 可執行或待決定的事項才開 issue；純知識放課程
- 標題格式：`[類型] 簡述`，例如 `[決策] 網站框架選擇`
- 每個 issue 至少要有一個 `type:*` 和一個 `area:*` label
- Labels：
  - `type:decision`：需要使用者做決定
  - `type:research`：需要上網查資料、整理比較
  - `type:feature`：系統功能開發
  - `type:bug`：程式錯誤
  - `type:docs`：文件／知識整理
  - `area:knowledge`：投資知識
  - `area:system`：投資輔助系統（程式）
  - `area:site`：知識網站
  - `area:repo`：repo 本身的設定與流程
- 使用 `.github/ISSUE_TEMPLATE/` 裡的範本
- 研究型 issue 完成後：結果寫進課程或 `docs/`，在 issue 留下連結再關閉
- 決策型 issue 完成後：寫 `docs/decisions/`，在 issue 留下連結再關閉

## Wiki / Discussions

- 目前**不使用** Wiki：知識統一放課程（single source of truth），避免兩邊不同步
- 目前**不使用** Discussions：開放式討論直接在對話中進行，結果記錄到 `docs/log/`
- 若之後要啟用，先開 `[決策]` issue 討論

## Project Board

- 用一個 GitHub Project（名稱：`Investment`，編號 `3`，https://github.com/users/recca0120/projects/3）管理所有 issue
- 加入 board：`gh project item-add 3 --owner recca0120 --url <issue網址>`，再用 `gh project item-edit` 設定 Status
- 欄位：`Backlog` → `Todo` → `In Progress` → `Done`
- 新開的 issue 一律加入 board，預設放 `Backlog`

## Git 規則

- 預設分支：`main`
- 文件類修改（`docs/`、`README.md`、`CLAUDE.md`）可以直接 commit 到 `main`
- 程式開發：開 branch `feat/<issue號>-簡述` 或 `fix/<issue號>-簡述`，用 PR 合併，PR 內文寫 `Closes #<issue號>`
- Commit message：Conventional Commits，描述用繁體中文
  - 例：`docs: 新增投資商品比較`、`feat: 定期定額回測器 MVP (#3)`
- commit／push 前先跟使用者確認，除非使用者已明確說可以直接做

## 投資內容規則

- 所有內容都是學習筆記，不構成投資建議；給建議時要講清楚前提與風險
- 網路查到的資料要附來源網址，並標註資料日期；稅率、費率等數字要提醒以官方最新規定為準
- 優先提供多種方案並比較優缺點，而不是只給單一答案
- 不在 repo 中寫入使用者真實持股、金額、帳號

## 系統開發規則（之後會補充）

- 語言：Python 3.12，套件管理用 `uv`；CI：`.github/workflows/python.yml`
- 開發流程依 `atdd` skill（repo 版，Python 系統與網站都適用）：第一個驗收測試先寫並用 check_red.py 確認紅燈；PR 前用 check_criteria.py 確認每條驗收條件都有測試；功能做完要關 issue 前，用突變測試檢查保護力（`uv run --with mutmut==3.8.1 mutmut run`，見 atdd skill 的 references/mutation-testing.md）
- 資料來源：FinMind（台股自己用原始價＋股利＋分割計算還原價；美股用 Adj_Close），yfinance 只做交叉驗證（見 `docs/decisions/0003-data-source.md`）

## 專案 Skills

- 位置：`.claude/skills/`（跟著 repo 版控，只在本專案生效）
- `zod`：zod 4 與網站／Python 共用資料格式（zod → JSON Schema → Pydantic）；碰到兩邊交換的資料（新增欄位、新資料檔、匯出腳本、`npm run schemas`）前先讀；附 parity_check（檢查兩邊判斷是否一致）與 verify-zod（升級 zod 後驗證）
- `site-design`：網站設計流程與規則（不拿設計問題問使用者、先研究再做樣稿、閱讀研究）；附 `scripts/shoot.py`（日間／夜間／手機截圖）
- `atdd`：第一個驗收測試先寫（設計 API）＋確認紅燈、每條驗收條件都要有測試；pytest 與 Vitest 都適用；附 3 個檢查 script（new_feature／check_red／check_criteria）；寫任何程式（含網站）前先讀
- 共用 skill `atdd-principles`（`~/.claude/skills/`）是通用原則；和 repo 版衝突時以 repo 版為準
- 新增或修改 skill 時用內建的 `skill-creator`；技術類 skill 要先上網查最新版並實測驗證

## 待整理

- 本檔案之後會逐步拆成 memory 與 skill，拆出去的規則要從這裡刪除，避免重複
