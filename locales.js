'use strict';

const messages = {
  en: {
    title: 'IE Stamp Duty & HTB Calc (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'IE Stamp Duty & HTB 2026',
    appSub: '1% / 2% / 6% Residential Stamp Duty · Help to Buy €30k/€35k · VAT-Excl. Base',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'Revenue.ie 2026: 1% ≤€1M · 2% €1M–€1.5M · 6% >€1.5M (VAT-Excl.) · HTB 10% up to €30k/€35k (≤€500k, ≥70% LTV)',
    msStamp: 'Stamp Duty',
    msHtb: 'HTB Grant',
    msCash: 'Upfront Cash',
    inputsHeading: 'Property, HTB & Buyer Profile (2026)',
    resetBtn: 'Reset',
    presetFtb400k: '€400k FTB',
    presetFtb250k: '€250k FTB',
    presetOver500k: '€550k (>500k)',
    presetLuxury2m: '€2M Luxury',
    lblPrice: 'Property Price (EUR)',
    hintPrice: 'VAT-exclusive price by default (1–50,000,000 EUR, ungrouped). HTB requires ≤ €500,000.',
    lblTaxPaid: '4-Year Income Tax & DIRT (EUR)',
    hintTaxPaid: 'Total Irish Income Tax + DIRT paid in the prior 4 tax years (excludes USC & PRSI).',
    lblBuyerProfile: 'Buyer & HTB Eligibility',
    profFtbNew: 'FTB New Build (≥70% LTV)',
    profFtbLowLtv: 'FTB New Build (<70% LTV)',
    profOther: 'Second-Hand / Home Mover',
    hintBuyerProfile: 'HTB applies only to First-Time Buyers of new builds / self-builds with mortgage ≥ 70% LTV.',
    lblVatBasis: 'Price VAT Basis (Stamp Duty)',
    vatExcl: 'VAT-Exclusive (Standard)',
    vatIncl: 'VAT-Incl. 13.5% (÷1.135)',
    hintVatBasis: 'Revenue charges Stamp Duty on VAT-exclusive consideration. Switch to ÷1.135 only if entering a VAT-inclusive developer sticker price.',
    lblHtbCap: 'HTB Statutory Cap',
    cap30k: '€30,000 (Pre-7 Oct 2026)',
    cap35k: '€35,000 (From 7 Oct 2026)',
    hintHtbCap: 'Standard cap is €30,000; raised to €35,000 for qualifying contracts signed from 7 Oct 2026.',
    lblRegime: 'Stamp Duty Regime',
    regStandard: 'Standard (1% / 2% / 6%)',
    regAptBlock: '3+ Apt Block (Max 2%)',
    regBulk10: 'Bulk 10+ Houses (15%)',
    hintRegime: '3+ apartments in one block cap excess over €1.5M at 2%; 10+ bulk houses/duplexes incur flat 15%.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Stamp Duty & Help to Buy Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiStamp: 'Estimated Stamp Duty',
    kpiHtb: 'Help to Buy (HTB)',
    kpiCash: 'Upfront Cash Needed',
    kpiEffRate: 'Effective Duty Rate',
    breakdownHeading: 'Itemized 2026 Revenue.ie Breakdown',
    rowBase: 'Stamp Duty Taxable Base',
    rowVatRemoved: '13.5% VAT Stripped (if incl.)',
    rowTier1: 'Tier 1: 1% (up to €1,000,000)',
    rowTier2: 'Tier 2: 2% (€1M – €1.5M)',
    rowTier3: 'Tier 3: Over €1,500,000',
    rowBulk: 'Bulk 10+ Houses (15% flat)',
    rowTotalStamp: 'Total Residential Stamp Duty',
    rowHtbTenPct: 'HTB 10% of Purchase Price',
    rowHtbCap: 'HTB Statutory Cap',
    rowHtbGrant: 'Help to Buy (HTB) Grant',
    rowMinDeposit: '10% Minimum Deposit',
    rowNetDeposit: 'Net Cash Deposit (after HTB)',
    rowUpfrontCash: 'Upfront Cash (Net Dep. + Duty)',
    stHtbEligible: 'HTB eligible — grant reduces your 10% minimum deposit.',
    stHtbZeroTax: 'HTB eligible by profile/price, but €0 grant because 4-year Income Tax & DIRT paid is €0.',
    stHtbOver500k: 'HTB ineligible: properties over €500,000 receive €0 Help to Buy relief.',
    stHtbLowLtv: 'HTB ineligible: Revenue requires a mortgage of at least 70% LTV.',
    stHtbOther: 'HTB ineligible: Help to Buy applies only to First-Time Buyers of new builds / self-builds.',
    stBulk10: 'Bulk acquisition (10+ houses/duplexes): flat 15% Stamp Duty applies and HTB is ineligible.',
    stVatInclSuffix: ' VAT-inclusive 13.5% stripped (÷1.135) for Stamp Duty base.',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped EUR amounts (≤ 2 decimal places).',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Estimates statutory 2026 Ireland Revenue residential Stamp Duty (1%/2%/6% on VAT-exclusive base) and Help to Buy (HTB) offline. Excludes solicitor fees, Land Registry fees, and individual lender underwriting. Not formal legal or tax advice.',
    aboutBody: '100% offline Ireland residential Stamp Duty and Help to Buy (HTB) calculator based on 2026 Revenue.ie rules (1% up to €1M, 2% €1M–€1.5M, 6% over €1.5M; VAT-exclusive default with optional ÷1.135 VAT-inclusive toggle; HTB 10% up to €30k/€35k for ≤€500k new builds with ≥70% LTV). Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '愛爾蘭印花稅與 Help to Buy 試算 (2026)',
    skipToMain: '跳至試算表單',
    appName: '愛爾蘭印花稅與 HTB 2026',
    appSub: '1% / 2% / 6% 住宅印花稅 · Help to Buy €30k/€35k · 預設未稅價計徵',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '愛爾蘭稅務局 2026：≤€1M 1% · €1M–€1.5M 2% · >€1.5M 6%（未稅計徵）· HTB 10% 上限 €30k/€35k（≤€500k、≥70% LTV）',
    msStamp: '印花稅',
    msHtb: 'HTB 補助',
    msCash: '前期現金',
    inputsHeading: '房價、HTB 與買方身分 (2026)',
    resetBtn: '重設',
    presetFtb400k: '€400k 首購',
    presetFtb250k: '€250k 首購',
    presetOver500k: '€550k (>500k)',
    presetLuxury2m: '€2M 豪宅',
    lblPrice: '購屋價格（EUR）',
    hintPrice: '預設為未含 VAT 售價（1–50,000,000 EUR，勿填逗號）。HTB 房價上限為 €500,000。',
    lblTaxPaid: '近 4 年所得稅與 DIRT（EUR）',
    hintTaxPaid: '過去 4 個稅務年度在愛爾蘭已繳之所得稅與存款利息稅總額（不含 USC 與 PRSI）。',
    lblBuyerProfile: '買方身分與 HTB 資格',
    profFtbNew: '首購新屋（貸款 ≥70% LTV）',
    profFtbLowLtv: '首購新屋（貸款 <70% LTV）',
    profOther: '中古屋／換屋族',
    hintBuyerProfile: 'HTB 僅適用購買新屋或自建屋且房貸成數 ≥ 70% LTV 之首購族。',
    lblVatBasis: '價格含稅基準（印花稅）',
    vatExcl: '未含 VAT（法定標準）',
    vatIncl: '含 13.5% VAT（÷1.135）',
    hintVatBasis: '稅務局以未含 VAT 價款課徵印花稅；僅在輸入建商含稅標價時切換為 ÷1.135。',
    lblHtbCap: 'HTB 法定補助上限',
    cap30k: '€30,000（2026/10/6 前）',
    cap35k: '€35,000（2026/10/7 起）',
    hintHtbCap: '標準上限為 €30,000；2026 年 10 月 7 日起簽約之符合資格案件調升至 €35,000。',
    lblRegime: '印花稅課徵機制',
    regStandard: '標準級距（1% / 2% / 6%）',
    regAptBlock: '3+ 戶公寓大樓（最高 2%）',
    regBulk10: '10+ 戶批次購屋（15%）',
    hintRegime: '同棟 3 戶以上公寓超過 €1.5M 部分上限 2%；10 戶以上批次購買住宅適用單一 15% 稅率。',
    saveToggle: '在此瀏覽器保存',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '印花稅與 Help to Buy 試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiStamp: '預估住宅印花稅',
    kpiHtb: 'Help to Buy 補助',
    kpiCash: '預估前期現金',
    kpiEffRate: '有效印花稅率',
    breakdownHeading: '2026 愛爾蘭稅務局明細',
    rowBase: '印花稅課稅基準（未稅）',
    rowVatRemoved: '扣除 13.5% VAT（若含稅）',
    rowTier1: '第 1 級：1%（€1,000,000 以內）',
    rowTier2: '第 2 級：2%（€1M – €1.5M）',
    rowTier3: '第 3 級：超過 €1,500,000',
    rowBulk: '10+ 戶批次購屋（單一 15%）',
    rowTotalStamp: '住宅印花稅總計',
    rowHtbTenPct: 'HTB 房價 10% 上限',
    rowHtbCap: 'HTB 法定金額上限',
    rowHtbGrant: '核定 Help to Buy 補助',
    rowMinDeposit: '10% 最低頭期款',
    rowNetDeposit: '扣抵 HTB 後自備頭期款',
    rowUpfrontCash: '前期現金需求（淨頭期＋印花稅）',
    stHtbEligible: '符合 HTB 資格 — 補助可直接折抵 10% 最低頭期款。',
    stHtbZeroTax: '身分與房價符合 HTB，但近 4 年已繳所得稅與 DIRT 為 €0，核定補助 €0。',
    stHtbOver500k: '不符合 HTB：房價超過 €500,000 一律無法請領 Help to Buy 補助。',
    stHtbLowLtv: '不符合 HTB：愛爾蘭稅務局規定貸款成數須達 70% LTV 以上。',
    stHtbOther: '不符合 HTB：Help to Buy 僅限首購新屋或自建屋，中古屋與換屋族不適用。',
    stBulk10: '10+ 戶批次購屋：適用單一 15% 印花稅率，且不適用 HTB 補助。',
    stVatInclSuffix: ' 已扣除 13.5% VAT（÷1.135）計算印花稅課稅基準。',
    errInvalidInput: '請檢查標示欄位 — 請輸入正確且不含逗號的 EUR 金額（最多兩位小數）。',
    sourcesHeading: '2026 法源依據與適用範圍',
    caveatText: '離線試算愛爾蘭稅務局（Revenue.ie）2026 住宅印花稅（預設未稅價 1%/2%/6%）與 Help to Buy（HTB）補助。不含律師費、地政登記費與銀行個別授信條件，僅供參考，非正式法律或稅務意見。',
    aboutBody: '100% 離線運作之愛爾蘭住宅印花稅與 Help to Buy 試算工具，依據 2026 Revenue.ie 法規（€1M 以內 1%、€1M–€1.5M 2%、逾 €1.5M 6%；預設未稅價並提供含 13.5% VAT 換算；HTB 10% 上限 €30k/€35k、€500k 門檻、≥70% LTV），零網路追蹤。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '目前已是最新版本。',
    updated: '已下載新版 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '單檔離線 HTML 快照（不自動連線更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿受限 — 請於下方手動複製。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '已更新欄位。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已修改已存資料。',
    reloadLatest: '重新載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料 — 請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
