'use strict';

const el = id => document.getElementById(id);
const STORAGE_KEY = 'ie-stamp-htb.state.v1';

const DEFAULTS = Object.freeze({
  propertyType: 'new',
  buyerType: 'ftb',
  price: 400000,
  siteValue: 120000,
  income: 95000,
  taxPaid4Yr: 32000,
  htbCapMode: '30k',
  apartmentBlockExempt: false,
  bulkTenPlus: false
});

const SAMPLE_STATE = Object.freeze({
  propertyType: 'new',
  buyerType: 'ftb',
  price: 425000,
  siteValue: 120000,
  income: 92000,
  taxPaid4Yr: 34500,
  htbCapMode: '30k',
  apartmentBlockExempt: false,
  bulkTenPlus: false
});

const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');
const errorBanner = el('errorBanner');

const priceInput = el('priceInput');
const siteValueInput = el('siteValueInput');
const incomeInput = el('incomeInput');
const taxPaidInput = el('taxPaidInput');

let toastTimer = 0;
let undoSnapshot = null;
let state = { ...DEFAULTS };
let activeMobileTab = 'inputs';

function showErrorRecovery() {
  if (errorBanner) errorBanner.hidden = false;
}

window.addEventListener('error', showErrorRecovery);
window.addEventListener('unhandledrejection', showErrorRecovery);

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  toastUndo.hidden = true;
  undoSnapshot = null;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 2000;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.undoState) {
    undoSnapshot = { ...options.undoState };
    toastUndo.hidden = false;
  } else {
    undoSnapshot = null;
    toastUndo.hidden = true;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

toastUndo.onclick = () => {
  if (!undoSnapshot) return;
  const restored = { ...undoSnapshot };
  hideToast();
  applyState(restored, { syncInputs: true, save: true });
  showToast(messages.en.undoneToast);
};

function formatEURCents(cents, forceDecimals = false) {
  const value = Math.round(Number(cents) || 0) / 100;
  const hasCents = forceDecimals || Math.abs(Math.round(Number(cents) || 0) % 100) > 0;
  return '€' + value.toLocaleString('en-IE', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0
  });
}

function formatCompactEUR(cents) {
  const eur = Math.round((Number(cents) || 0) / 100);
  return '€' + eur.toLocaleString('en-IE');
}

function formatInputNumber(eur) {
  if (!eur || eur <= 0) return '';
  const rounded = Math.round(eur * 100) / 100;
  const hasDecimals = Math.abs(rounded - Math.round(rounded)) > 0.001;
  return rounded.toLocaleString('en-IE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: hasDecimals ? 2 : 0
  });
}

function parseMoneyInput(raw, maxEur) {
  const cleaned = String(raw || '').replace(/[^0-9.]/g, '');
  if (!cleaned) return 0;
  const parts = cleaned.split('.');
  const normalized = parts.length > 1 ? parts[0] + '.' + parts.slice(1).join('').slice(0, 2) : parts[0];
  const val = Number(normalized);
  if (!Number.isFinite(val) || val < 0) return 0;
  return Math.min(val, maxEur);
}

function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULTS };
  const propertyType = ['new', 'secondhand', 'selfbuild'].includes(raw.propertyType)
    ? raw.propertyType
    : DEFAULTS.propertyType;
  const buyerType = raw.buyerType === 'mover' ? 'mover' : 'ftb';
  const clamp = (val, max, fallback) => {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? Math.min(Math.round(n * 100) / 100, max) : fallback;
  };
  return {
    propertyType,
    buyerType,
    price: clamp(raw.price, window.IEStampHTB.MAX_PRICE_EUR, DEFAULTS.price),
    siteValue: clamp(raw.siteValue, window.IEStampHTB.MAX_PRICE_EUR, DEFAULTS.siteValue),
    income: clamp(raw.income, window.IEStampHTB.MAX_INCOME_EUR, DEFAULTS.income),
    taxPaid4Yr: clamp(raw.taxPaid4Yr, window.IEStampHTB.MAX_TAX_EUR, DEFAULTS.taxPaid4Yr),
    htbCapMode: raw.htbCapMode === '35k' ? '35k' : '30k',
    apartmentBlockExempt: Boolean(raw.apartmentBlockExempt),
    bulkTenPlus: Boolean(raw.bulkTenPlus)
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      schemaVersion: 1,
      ...state
    }));
  } catch {}
}

function loadInitialState() {
  const hash = location.hash ? location.hash.slice(1) : '';
  if (hash) {
    const p = new URLSearchParams(hash);
    if (p.has('price') || p.has('prop') || p.has('buyer') || p.has('income')) {
      return sanitizeState({
        propertyType: p.get('prop'),
        buyerType: p.get('buyer'),
        price: p.has('price') ? Number(p.get('price')) : DEFAULTS.price,
        siteValue: p.has('site') ? Number(p.get('site')) : DEFAULTS.siteValue,
        income: p.has('income') ? Number(p.get('income')) : DEFAULTS.income,
        taxPaid4Yr: p.has('tax') ? Number(p.get('tax')) : DEFAULTS.taxPaid4Yr,
        htbCapMode: p.get('htbcap') === '35k' ? '35k' : '30k',
        apartmentBlockExempt: p.get('apt') === '1',
        bulkTenPlus: p.get('bulk') === '1'
      });
    }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return sanitizeState(JSON.parse(raw));
  } catch {}
  return { ...DEFAULTS };
}

function buildShareURL() {
  const base = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/ie-stamp-htb/'
    : location.origin + location.pathname;
  const params = new URLSearchParams({
    prop: state.propertyType,
    buyer: state.buyerType,
    price: String(state.price),
    income: String(state.income),
    tax: String(state.taxPaid4Yr),
    htbcap: state.htbCapMode
  });
  if (state.propertyType === 'selfbuild') params.set('site', String(state.siteValue));
  if (state.apartmentBlockExempt) params.set('apt', '1');
  if (state.bulkTenPlus) params.set('bulk', '1');
  return `${base}#${params.toString()}`;
}

function buildSummaryText(result) {
  const propLabel = state.propertyType === 'new'
    ? 'New Build (incl. 13.5% VAT)'
    : state.propertyType === 'selfbuild'
      ? 'Self-Build'
      : 'Second-Hand Home';
  const buyerLabel = state.buyerType === 'ftb' ? 'First-Time Buyer (4× LTI)' : 'Home Mover (3.5× LTI)';
  const lines = [
    `IE Stamp Duty & HTB Estimate (${window.IEStampHTB.LAW_META.taxYear})`,
    `Property: ${formatEURCents(result.stampDuty.priceCents)} · ${propLabel}`,
    `Buyer: ${buyerLabel} · Income ${formatEURCents(window.IEStampHTB.toCents(state.income))}`,
    `Stamp Duty: ${formatEURCents(result.stampDuty.totalCents)} (on ${formatEURCents(result.stampDuty.baseCents)} base)`,
    `Help to Buy (HTB): ${formatEURCents(result.htb.refundCents)}`,
    `Max Mortgage: ${formatEURCents(result.mortgage.maxMortgageCents)} (${result.mortgage.mortgageLtvPct.toFixed(1)}% LTV)`,
    `Upfront Cash Needed (Net Deposit + Stamp Duty): ${formatEURCents(result.mortgage.totalCashToCloseCents)}`,
    `Link: ${buildShareURL()}`,
    'For local estimation only — not formal legal, tax, or mortgage advice.'
  ];
  return lines.join('\n');
}

function setMobileTab(tab) {
  activeMobileTab = tab === 'breakdown' ? 'breakdown' : 'inputs';
  const isInputs = activeMobileTab === 'inputs';
  el('tabInputsBtn').setAttribute('aria-selected', String(isInputs));
  el('tabBreakdownBtn').setAttribute('aria-selected', String(!isInputs));
  el('panelInputs').classList.toggle('is-active', isInputs);
  el('panelBreakdown').classList.toggle('is-active', !isInputs);
}

function renderNotices(result) {
  const box = el('notices');
  const items = [];

  if (result.stampDuty.priceCents > 0 && state.propertyType === 'new') {
    items.push({
      tone: 'is-good',
      text: `New build VAT adjustment: Stamp Duty is charged on the VAT-exclusive price (${formatEURCents(result.stampDuty.baseCents)}), excluding ${formatEURCents(result.stampDuty.vatRemovedCents)} (13.5% VAT).`
    });
  }

  if (result.htb.reason === 'over_500k') {
    items.push({
      tone: 'is-warn',
      text: 'HTB cliff-edge: Properties over €500,000 receive €0 Help to Buy relief (even if €1 over €500k).'
    });
  } else if (result.htb.reason === 'secondhand') {
    items.push({
      tone: '',
      text: 'Help to Buy applies only to new builds and once-off self-builds; second-hand homes are ineligible.'
    });
  } else if (result.htb.reason === 'not_ftb') {
    items.push({
      tone: '',
      text: 'Help to Buy is limited to First-Time Buyers; Home Movers are capped at 3.5× LTI by Central Bank rules.'
    });
  } else if (result.htb.reason === 'below_70_ltv') {
    items.push({
      tone: 'is-warn',
      text: `HTB requires a mortgage of at least 70% LTV (${formatEURCents(result.htb.minMortgageRequiredCents)}). At current income, max mortgage is ${result.mortgage.mortgageLtvPct.toFixed(1)}% LTV.`
    });
  } else if (result.htb.eligible && result.htb.taxPaid4YrCents < Math.min(result.htb.capCents, result.htb.tenPctCents)) {
    items.push({
      tone: '',
      text: `HTB capped by your 4-year Income Tax & DIRT paid (${formatEURCents(result.htb.taxPaid4YrCents)}) rather than 10% (${formatEURCents(result.htb.tenPctCents)}).`
    });
  }

  if (result.mortgage.ltiShortfallCents > 0) {
    items.push({
      tone: 'is-warn',
      text: `Central Bank ${result.mortgage.ltiMultiple}× LTI limits your loan to ${formatEURCents(result.mortgage.maxMortgageCents)} (${formatEURCents(result.mortgage.ltiShortfallCents)} below 90% LTV), increasing the deposit needed.`
    });
  }

  box.replaceChildren();
  for (const item of items) {
    const p = document.createElement('p');
    p.className = 'notice-box' + (item.tone ? ' ' + item.tone : '');
    p.textContent = item.text;
    box.append(p);
  }
}

function renderBreakdown(result) {
  const tbody = el('breakdownBody');
  tbody.replaceChildren();
  for (const row of result.stampDuty.rows) {
    const tr = document.createElement('tr');
    if (row.isSpecial) tr.className = 'is-special';
    else if (row.taxableCents <= 0) tr.className = 'is-zero';

    const bandTd = document.createElement('td');
    bandTd.textContent = row.label;

    const sliceTd = document.createElement('td');
    sliceTd.className = 'num';
    sliceTd.textContent = formatEURCents(row.taxableCents);

    const rateTd = document.createElement('td');
    rateTd.className = 'num';
    rateTd.textContent = `${row.ratePct}%`;

    const taxTd = document.createElement('td');
    taxTd.className = 'num';
    taxTd.textContent = formatEURCents(row.taxCents);

    tr.append(bandTd, sliceTd, rateTd, taxTd);
    tbody.append(tr);
  }
}

function renderCbiGrid(result) {
  const grid = el('cbiRows');
  const m = result.mortgage;
  const cells = [
    [`${m.ltiMultiple}× LTI ceiling`, formatEURCents(m.maxLtiMortgageCents)],
    ['90% LTV ceiling', formatEURCents(m.maxLtvMortgageCents)],
    ['Total deposit needed', formatEURCents(m.totalDepositRequiredCents)],
    ['Net cash deposit (after HTB)', formatEURCents(m.netCashDepositCents)]
  ];
  grid.replaceChildren();
  for (const [label, val] of cells) {
    const div = document.createElement('div');
    div.className = 'cbi-cell';
    const sp = document.createElement('span');
    sp.textContent = label;
    const st = document.createElement('strong');
    st.textContent = val;
    div.append(sp, st);
    grid.append(div);
  }
}

// Validate the complete amount before parsing, saving or sharing it.
function validPrice() {
  const input = document.getElementById('priceInput');
  const raw = input.value.trim();
  const valid = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(raw);
  if (input.getAttribute('aria-invalid') === String(!valid)) return valid;
  input.setAttribute('aria-invalid', String(!valid));
  input.style.outline = valid ? '' : '2px solid currentColor';
  let hint = document.getElementById('amountFormatHint');
  if (!hint) {
    hint = document.createElement('small');
    hint.id = 'amountFormatHint';
    hint.setAttribute('role', 'alert');
    hint.textContent = '⚠ 1234.56';
    input.parentElement.after(hint);
    input.setAttribute('aria-errormessage', hint.id);
  }
  hint.hidden = valid;
  for (const node of document.querySelectorAll('#panelBreakdown, #kpiStamp, #kpiHtb, #kpiLoan')) {
    if (valid) node.style.removeProperty('display');
    else node.style.setProperty('display', 'none', 'important');
  }
  for (const button of document.querySelectorAll('#shareResult, #copySummary, #printBtn, #tabBreakdownBtn')) button.disabled = !valid;
  return valid;
}

function render() {
  if (!validPrice()) return;
  const result = window.IEStampHTB.calculateIrelandProperty(state);
  window.__lastResult = result;

  for (const btn of document.querySelectorAll('#propertyTypeGroup [data-prop]')) {
    btn.setAttribute('aria-checked', String(btn.dataset.prop === state.propertyType));
  }
  for (const btn of document.querySelectorAll('#buyerGroup [data-buyer]')) {
    btn.setAttribute('aria-checked', String(btn.dataset.buyer === state.buyerType));
  }
  for (const btn of document.querySelectorAll('#htbCapGroup [data-cap]')) {
    btn.setAttribute('aria-checked', String(btn.dataset.cap === state.htbCapMode));
  }
  for (const btn of document.querySelectorAll('.chip-btn[data-price]')) {
    btn.classList.toggle('active', Number(btn.dataset.price) === state.price);
  }

  el('siteValueGroup').hidden = state.propertyType !== 'selfbuild';

  el('aptBlockToggle').setAttribute('aria-checked', String(state.apartmentBlockExempt));
  el('aptBlockPill').textContent = state.apartmentBlockExempt ? 'On' : 'Off';
  el('bulkTenToggle').setAttribute('aria-checked', String(state.bulkTenPlus));
  el('bulkTenPill').textContent = state.bulkTenPlus ? 'On' : 'Off';

  // Mobile live KPI bar
  el('kpiStamp').textContent = formatCompactEUR(result.stampDuty.totalCents);
  el('kpiHtb').textContent = formatCompactEUR(result.htb.refundCents);
  el('kpiLoan').textContent = formatCompactEUR(result.mortgage.maxMortgageCents);

  // Desktop / Breakdown Hero cards
  el('stampDutyTotal').textContent = formatEURCents(result.stampDuty.totalCents);
  el('stampDutySub').textContent = `Base ${formatCompactEUR(result.stampDuty.baseCents)} · ${result.stampDuty.effectiveRatePct.toFixed(2)}% eff.`;

  el('htbTotal').textContent = formatEURCents(result.htb.refundCents);
  if (result.htb.eligible) {
    el('htbSub').textContent = `10% = ${formatCompactEUR(result.htb.tenPctCents)} · Cap ${formatCompactEUR(result.htb.capCents)}`;
  } else if (result.htb.reason === 'over_500k') {
    el('htbSub').textContent = 'Ineligible (price > €500k)';
  } else if (result.htb.reason === 'secondhand') {
    el('htbSub').textContent = 'New builds & self-builds only';
  } else if (result.htb.reason === 'not_ftb') {
    el('htbSub').textContent = 'First-Time Buyers only';
  } else if (result.htb.reason === 'below_70_ltv') {
    el('htbSub').textContent = 'Needs ≥ 70% LTV mortgage';
  } else {
    el('htbSub').textContent = 'Enter price > €0';
  }

  el('maxLoanTotal').textContent = formatEURCents(result.mortgage.maxMortgageCents);
  el('maxLoanSub').textContent = result.mortgage.bindingConstraint === 'lti'
    ? `Capped by ${result.mortgage.ltiMultiple}× LTI (${result.mortgage.mortgageLtvPct.toFixed(1)}% LTV)`
    : result.mortgage.bindingConstraint === 'ltv'
      ? `90% LTV limit (${result.mortgage.ltiMultiple}× LTI = ${formatCompactEUR(result.mortgage.maxLtiMortgageCents)})`
      : 'Enter purchase price';

  el('cashNeededTotal').textContent = formatEURCents(result.mortgage.totalCashToCloseCents);
  el('cashNeededSub').textContent = `${formatCompactEUR(result.mortgage.netCashDepositCents)} net dep. + ${formatCompactEUR(result.stampDuty.totalCents)} duty`;

  el('vatBasisTag').textContent = state.propertyType === 'new'
    ? 'VAT-excl. base (÷1.135)'
    : state.propertyType === 'selfbuild'
      ? 'Site value base'
      : 'Full price base';

  el('printSubtitle').textContent = `${window.IEStampHTB.LAW_META.region} · ${window.IEStampHTB.LAW_META.taxYear} · ${RELEASE}`;

  renderNotices(result);
  renderBreakdown(result);
  renderCbiGrid(result);
}

function syncAllInputs() {
  priceInput.value = formatInputNumber(state.price);
  siteValueInput.value = formatInputNumber(state.siteValue);
  incomeInput.value = formatInputNumber(state.income);
  taxPaidInput.value = formatInputNumber(state.taxPaid4Yr);
}

function applyState(next, options = {}) {
  state = sanitizeState(next);
  if (options.syncInputs) syncAllInputs();
  if (options.save !== false) saveState();
  render();
}

function translateStatic() {
  const t = messages.en;
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  el('version').textContent = `${RELEASE} · Beta`;
  el('help').setAttribute('aria-label', t.help);
  el('close').setAttribute('aria-label', t.close);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const params = new URLSearchParams({ app: 'ie-stamp-htb', v: RELEASE, lang: 'en' });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  const reviewBanner = el('lawReviewBanner');
  if (reviewBanner && window.IEStampHTB) {
    const due = window.IEStampHTB.isLawReviewDue(new Date());
    reviewBanner.hidden = !due;
    if (due) {
      el('lawReviewText').textContent = `Rates cover ${window.IEStampHTB.LAW_META.taxYear} (review due ${window.IEStampHTB.LAW_META.reviewDue}). Calculator stays open; verify latest Revenue.ie & Central Bank rules.`;
    }
  }
}

el('tabInputsBtn').onclick = () => setMobileTab('inputs');
el('tabBreakdownBtn').onclick = () => setMobileTab('breakdown');

for (const btn of document.querySelectorAll('#propertyTypeGroup [data-prop]')) {
  btn.onclick = () => applyState({ ...state, propertyType: btn.dataset.prop });
}
for (const btn of document.querySelectorAll('#buyerGroup [data-buyer]')) {
  btn.onclick = () => applyState({ ...state, buyerType: btn.dataset.buyer });
}
for (const btn of document.querySelectorAll('#htbCapGroup [data-cap]')) {
  btn.onclick = () => applyState({ ...state, htbCapMode: btn.dataset.cap });
}
for (const btn of document.querySelectorAll('.chip-btn[data-price]')) {
  btn.onclick = () => applyState({ ...state, price: Number(btn.dataset.price) }, { syncInputs: true });
}

el('aptBlockToggle').onclick = () => applyState({ ...state, apartmentBlockExempt: !state.apartmentBlockExempt });
el('bulkTenToggle').onclick = () => applyState({ ...state, bulkTenPlus: !state.bulkTenPlus });

el('clearPrice').onclick = () => {
  applyState({ ...state, price: 0 }, { syncInputs: true });
  priceInput.focus();
};

function bindMoneyField(input, key, maxEur) {
  input.addEventListener('input', () => {
    if (key === 'price' && !validPrice()) return;
    const parsed = parseMoneyInput(input.value, maxEur);
    applyState({ ...state, [key]: parsed }, { syncInputs: false });
  });
  input.addEventListener('blur', () => {
    if (key === 'price' && !validPrice()) return;
    input.value = formatInputNumber(state[key]);
  });
}

bindMoneyField(priceInput, 'price', window.IEStampHTB.MAX_PRICE_EUR);
bindMoneyField(siteValueInput, 'siteValue', window.IEStampHTB.MAX_PRICE_EUR);
bindMoneyField(incomeInput, 'income', window.IEStampHTB.MAX_INCOME_EUR);
bindMoneyField(taxPaidInput, 'taxPaid4Yr', window.IEStampHTB.MAX_TAX_EUR);

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

el('copySummary').onclick = async () => {
  const result = window.__lastResult || window.IEStampHTB.calculateIrelandProperty(state);
  const ok = await copyText(buildSummaryText(result));
  showToast(ok ? messages.en.shareCopied : messages.en.shareFailed);
};

el('shareResult').onclick = async () => {
  const result = window.__lastResult || window.IEStampHTB.calculateIrelandProperty(state);
  const text = buildSummaryText(result);
  const url = buildShareURL();
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `IE Stamp Duty ${formatCompactEUR(result.stampDuty.totalCents)} · HTB ${formatCompactEUR(result.htb.refundCents)}`,
        text,
        url
      });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const ok = await copyText(text);
  showToast(ok ? messages.en.shareCopied : messages.en.shareFailed);
};

el('printBtn').onclick = () => {
  if (typeof window.print === 'function') window.print();
};

el('resetBtn').onclick = () => {
  const prev = { ...state };
  applyState({ ...DEFAULTS }, { syncInputs: true });
  showToast(messages.en.resetToast, { durationMs: 4200, undoState: prev });
};

el('loadSampleBtn').onclick = () => {
  const prev = { ...state };
  applyState({ ...SAMPLE_STATE }, { syncInputs: true });
  showToast(messages.en.sampleToast, { durationMs: 4200, undoState: prev });
};

el('help').onclick = () => dialog.showModal();

el('recoverBtn').onclick = () => {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  if (errorBanner) errorBanner.hidden = true;
  applyState({ ...DEFAULTS }, { syncInputs: true, save: true });
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.hasCustomCalculation = () =>
  state.propertyType !== DEFAULTS.propertyType ||
  state.buyerType !== DEFAULTS.buyerType ||
  state.price !== DEFAULTS.price ||
  state.siteValue !== DEFAULTS.siteValue ||
  state.income !== DEFAULTS.income ||
  state.taxPaid4Yr !== DEFAULTS.taxPaid4Yr ||
  state.htbCapMode !== DEFAULTS.htbCapMode ||
  state.apartmentBlockExempt !== DEFAULTS.apartmentBlockExempt ||
  state.bulkTenPlus !== DEFAULTS.bulkTenPlus;

translateStatic();
state = loadInitialState();
syncAllInputs();
setMobileTab('inputs');
render();
