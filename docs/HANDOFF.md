# ie-stamp-htb 專案交接（v001 · Beta）

## 目標與地區分類

- **Slug 與顯示名稱**：`ie-stamp-htb` / **IE Stamp Duty & HTB Calc**（中文：**愛爾蘭印花稅與 Help to Buy**）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**
- **ISO 3166-1 alpha-2 代碼**：`IE`（`index.html` 與 `<main>` 皆已標註 `data-region="IE"`，`<meta name="region" content="IE">`）
- **版號與發表狀態**：`v001`（`version.js` 為 `'v001'`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）
- **介面語系（R127）**：Beta 期依授權採單語 `[en]`（隱藏 `#language`），`tools/directory-names.json` 已填齊全部 18 語系公開名稱並標註 Ireland／愛爾蘭；日後摘除 `Beta` 轉正前須補齊全 18 語系 UI 並通過 `PERSONA-QA`。

## 發布與交接狀態

- **本機狀態**：已完成 `v001 · Beta` 開發、硬防線全綠、獨立唯讀評審團 2.1 複驗放行並乾淨本機 `git commit`。
- **GH 發布狀態**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線解耦規範 `R181`，開發對話未執行 `gh repo create` 或 `git push`）。
- **Local 清單**：已透過 `webapp-kit/tools/catalog.mjs --add ie-stamp-htb "IE Stamp Duty & HTB Calc"` 登記。

## 核心架構與法規實作

- `calc.js`：純邏輯與法規常數層（無 DOM 依賴），導出 `LAW_META`（`region: 'IE'`, `taxYear: '2025-2026'`, `effectiveFrom: '2025-01-01'`, `reviewDue: '2027-01-01'`, `authority: 'Revenue Commissioners (Ireland) & Central Bank of Ireland'`, `officialUrl`）。
  1. **愛爾蘭住宅印花稅**：`1%`（≤ €1M）、`2%`（€1M–€1.5M）、`6%`（> €1.5M）；新建案依未含 13.5% VAT 基數課徵（`price ÷ 1.135`）；同棟 3 戶以上公寓免除 6% 級距（上限 2%）；12 個月內購買 10 戶以上住宅／複式套用 15% 單一稅率；全程採整數歐分運算確保零尾差守恆。
  2. **Help to Buy（HTB）**：首購族購買或自建價格 ≤ €500,000 且貸款成數 ≥ 70% LTV 時，取「10% 房價」、「法定上限（預設 €30,000；2026-10-07 起簽約可切 €35,000）」與「前 4 個稅年已繳 Income Tax + DIRT」三者最小值。
  3. **愛爾蘭央行房貸規則**：首購族 `4×` 年總收入（LTI）、換屋族 `3.5×` LTI，並受 `90% LTV`（最低 10% 頭期款）上限約束，算出最大可貸額度、淨現金自備款與交屋前總現金需求。
- `app.js` / `style.css` / `index.html`：
  - 桌機 `1280×800` 左右雙欄一屏收盡（`shRatio = 1.00`）；手機 `390×844` 置頂 3 格即時 KPI + 2 語意分頁（`Inputs` `shRatio = 1.00` / `Breakdown & Cash` `shRatio = 1.29`）；`@media screen` 限縮 `[hidden]`（`R105`/`R161`）確保任一分頁皆可直印 A4。
  - `localStorage` 鍵：`ie-stamp-htb.state.v1`（含 `schemaVersion: 1`，全程 `try/catch`）；`Date.UTC()` 比對 `LAW_META.reviewDue` 控制跨年度低調黃條 `#lawReviewBanner`；Reset／套範例採 `popover="manual"` 4.2 秒 Undo 條；主頁設 `#shareResult`（含 `data-role="share"` 與 `#prop=...` 隱私連結），`#moreApps` 僅置於「？」底部。

## 驗收紀錄與評審團 2.1 分數

- **獨立唯讀評審團 2.1 最終分數**：**94 / 100**（第 1 輪 87 分指出手機明細表 Duty 欄水平裁切與桌機 `#copySummary` 折行超屏兩項 P1；第 2 輪修繕複驗達 **94 / 100，零 P0 / 零 P1**，合規底線 R105/R110/R099/R053/R127/R130 全數 Pass）。
- `node tools/prepare-preview.mjs`：`Preview v001`，`offline.html` 與來源同步。
- `node --test tools/verify.mjs`：**20 / 20 PASS**（含 `LAW_META`、`Date.UTC` 到期判斷、印花稅／HTB／LTI 整數歐分精算與邊界、18 語 `directory-names.json`、SW 雙軌隔離、GoatCounter 隱私隔離、孤兒控件檢核）。
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs . --strict`：**0 error(s), 0 warn(s) PASS**。
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs ie-stamp-htb`：**8 / 8 gates PASS**。

## 公開清單 18 語系一句話自然簡介草稿（R040）

| 語系 | 一句話簡介草稿 |
| --- | --- |
| `en` | Calculate Ireland residential Stamp Duty (1%/2%/6%), Help to Buy refund, and Central Bank 4x LTI mortgage limits offline. |
| `zh-TW` | 離線試算愛爾蘭住宅印花稅（1%/2%/6%）、Help to Buy 首購退稅與央行 4 倍收入房貸上限。 |
| `zh-CN` | 离线计算爱尔兰住宅印花税（1%/2%/6%）、Help to Buy 购房退税与央行 4 倍收入房贷上限。 |
| `ja` | アイルランドの住宅印紙税（1%/2%/6%）、Help to Buy還付、中央銀行4倍LTI住宅ローン上限をオフライン試算。 |
| `ko` | 아일랜드 주택 인지세(1%/2%/6%), Help to Buy 환급, 중앙은행 4배 LTI 대출 한도를 오프라인으로 계산합니다. |
| `es` | Calcula sin conexión el impuesto de timbre residencial de Irlanda (1%/2%/6%), la ayuda Help to Buy y el límite hipotecario 4x LTI. |
| `pt` | Calcule offline o imposto de selo residencial da Irlanda (1%/2%/6%), o reembolso Help to Buy e o limite hipotecário 4x LTI. |
| `fr` | Calculez hors ligne les droits de timbre résidentiels en Irlande (1%/2%/6%), l'aide Help to Buy et le plafond d'emprunt 4x LTI. |
| `de` | Berechnen Sie Irlands Wohnimmobilien-Stempelsteuer (1%/2%/6%), Help-to-Buy-Erstattung und 4x-LTI-Hypothekenlimit offline. |
| `it` | Calcola offline l'imposta di bollo residenziale in Irlanda (1%/2%/6%), il rimborso Help to Buy e il limite mutuo 4x LTI. |
| `ru` | Офлайн-расчёт гербового сбора на жильё в Ирландии (1%/2%/6%), возврата Help to Buy и ипотечного лимита 4x LTI. |
| `tr` | İrlanda konut damga vergisini (%1/%2/%6), Help to Buy iadesini ve Merkez Bankası 4x LTI konut kredisi sınırını çevrimdışı hesaplayın. |
| `ar` | احسب رسوم الدمغة السكنية في أيرلندا (1%/2%/6%) واسترداد Help to Buy وسقف الرهن العقاري 4x LTI دون اتصال. |
| `hi` | आयरलैंड आवासीय स्टाम्प ड्यूटी (1%/2%/6%), Help to Buy रिफंड और सेंट्रल बैंक 4x LTI होम लोन सीमा ऑफ़लाइन गणना करें। |
| `bn` | আয়ারল্যান্ডের আবাসিক স্ট্যাম্প ডিউটি (1%/2%/6%), Help to Buy রিফান্ড ও কেন্দ্রীয় ব্যাংকের 4x LTI মর্টগেজ সীমা অফলাইনে হিসাব করুন। |
| `id` | Hitung bea meterai properti Irlandia (1%/2%/6%), pengembalian Help to Buy, dan batas KPR 4x LTI Bank Sentral secara luring. |
| `vi` | Tính ngoại tuyến thuế trước bạ nhà ở Ireland (1%/2%/6%), hoàn thuế Help to Buy và hạn mức vay mua nhà 4x LTI. |
| `th` | คำนวณอากรแสตมป์บ้านในไอร์แลนด์ (1%/2%/6%) เงินคืน Help to Buy และวงเงินกู้บ้าน 4x LTI แบบออฟไลน์ |

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T14:48:05.782Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ie-stamp-htb（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ie-stamp-htb/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ie-stamp-htb --sync --queue` 投遞至 `webApps` 待合批收錄。
