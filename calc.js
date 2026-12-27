'use strict';

// Ireland Residential Stamp Duty (1% / 2% / 6%), Help to Buy (HTB),
// and Central Bank of Ireland Mortgage Rules (4x LTI FTB / 3.5x LTI Mover, 90% LTV).
// All monetary calculations use integer Euro cents to prevent floating-point drift.

const LAW_META = Object.freeze({
  region: 'IE',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2027-01-01',
  authority: 'Revenue Commissioners (Ireland) & Central Bank of Ireland',
  officialUrl: 'https://www.revenue.ie/en/property/stamp-duty/index.aspx'
});

const VAT_RATE_NUM = 1000;
const VAT_RATE_DEN = 1135; // 13.5% Irish residential VAT

const MAX_PRICE_EUR = 50_000_000;
const MAX_INCOME_EUR = 10_000_000;
const MAX_TAX_EUR = 5_000_000;

const BAND_1_LIMIT_CENTS = 100_000_000; // €1,000,000
const BAND_2_LIMIT_CENTS = 150_000_000; // €1,500,000

const HTB_PRICE_CAP_CENTS = 50_000_000; // €500,000
const HTB_CAP_STANDARD_CENTS = 3_000_000; // €30,000 (contracts up to 6 Oct 2026)
const HTB_CAP_ENHANCED_CENTS = 3_500_000; // €35,000 (contracts from 7 Oct 2026)
const HTB_MIN_LTV_PCT = 70;

const LTI_FTB = 4.0;
const LTI_SUBSEQUENT = 3.5;
const CBI_MAX_LTV_PCT = 90;

function parseUtcYmd(ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || '').trim());
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function isLawReviewDue(referenceDate = new Date()) {
  const dueMs = parseUtcYmd(LAW_META.reviewDue);
  if (dueMs == null) return false;
  let nowMs;
  if (typeof referenceDate === 'string') {
    nowMs = parseUtcYmd(referenceDate);
  } else if (referenceDate instanceof Date && Number.isFinite(referenceDate.getTime())) {
    nowMs = Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate()
    );
  }
  if (nowMs == null) return false;
  return nowMs >= dueMs;
}

function toCents(eurValue, maxEur = MAX_PRICE_EUR) {
  const n = Number(eurValue);
  if (!Number.isFinite(n) || n <= 0) return 0;
  const clamped = Math.min(maxEur, Math.max(0, n));
  return Math.round(clamped * 100);
}

function centsToEur(cents) {
  return Math.round(cents) / 100;
}

function normalizeInput(raw = {}) {
  const propertyType = ['new', 'secondhand', 'selfbuild'].includes(raw.propertyType)
    ? raw.propertyType
    : 'new';
  const buyerType = raw.buyerType === 'mover' ? 'mover' : 'ftb';
  const priceCents = toCents(raw.price ?? 400000, MAX_PRICE_EUR);
  const siteValueCents = propertyType === 'selfbuild'
    ? Math.min(priceCents, toCents(raw.siteValue ?? 120000, MAX_PRICE_EUR))
    : 0;
  const incomeCents = toCents(raw.income ?? 95000, MAX_INCOME_EUR);
  const taxPaid4YrCents = toCents(raw.taxPaid4Yr ?? 32000, MAX_TAX_EUR);
  const htbCapMode = raw.htbCapMode === '35k' ? '35k' : '30k';
  const apartmentBlockExempt = Boolean(raw.apartmentBlockExempt);
  const bulkTenPlus = Boolean(raw.bulkTenPlus);

  return {
    propertyType,
    buyerType,
    priceCents,
    siteValueCents,
    incomeCents,
    taxPaid4YrCents,
    htbCapMode,
    apartmentBlockExempt,
    bulkTenPlus
  };
}

function computeStampDuty(baseCents, options = {}) {
  const bulkTenPlus = Boolean(options.bulkTenPlus);
  const apartmentBlockExempt = Boolean(options.apartmentBlockExempt);

  if (baseCents <= 0) {
    return {
      baseCents: 0,
      totalCents: 0,
      effectiveRatePct: 0,
      topRatePct: 0,
      rows: [
        { label: 'Up to €1,000,000', fromCents: 0, toCents: BAND_1_LIMIT_CENTS, taxableCents: 0, ratePct: 1, taxCents: 0 },
        { label: '€1,000,000 – €1,500,000', fromCents: BAND_1_LIMIT_CENTS, toCents: BAND_2_LIMIT_CENTS, taxableCents: 0, ratePct: 2, taxCents: 0 },
        { label: 'Over €1,500,000', fromCents: BAND_2_LIMIT_CENTS, toCents: Infinity, taxableCents: 0, ratePct: apartmentBlockExempt ? 2 : 6, taxCents: 0 }
      ]
    };
  }

  if (bulkTenPlus) {
    const taxCents = Math.round((baseCents * 15) / 100);
    return {
      baseCents,
      totalCents: taxCents,
      effectiveRatePct: (taxCents / baseCents) * 100,
      topRatePct: 15,
      rows: [
        {
          label: 'Bulk acquisition (10+ houses/duplexes)',
          fromCents: 0,
          toCents: Infinity,
          taxableCents: baseCents,
          ratePct: 15,
          taxCents,
          isSpecial: true
        }
      ]
    };
  }

  const slice1 = Math.min(baseCents, BAND_1_LIMIT_CENTS);
  const slice2 = Math.max(0, Math.min(baseCents, BAND_2_LIMIT_CENTS) - BAND_1_LIMIT_CENTS);
  const slice3 = Math.max(0, baseCents - BAND_2_LIMIT_CENTS);
  const tier3Rate = apartmentBlockExempt ? 2 : 6;

  const tax1 = Math.round((slice1 * 1) / 100);
  const tax2 = Math.round((slice2 * 2) / 100);
  const tax3 = Math.round((slice3 * tier3Rate) / 100);
  const totalCents = tax1 + tax2 + tax3;

  const rows = [
    {
      label: 'Up to €1,000,000',
      fromCents: 0,
      toCents: BAND_1_LIMIT_CENTS,
      taxableCents: slice1,
      ratePct: 1,
      taxCents: tax1
    },
    {
      label: '€1,000,000 – €1,500,000',
      fromCents: BAND_1_LIMIT_CENTS,
      toCents: BAND_2_LIMIT_CENTS,
      taxableCents: slice2,
      ratePct: 2,
      taxCents: tax2
    },
    {
      label: apartmentBlockExempt ? 'Over €1,500,000 (3+ apt cap)' : 'Over €1,500,000',
      fromCents: BAND_2_LIMIT_CENTS,
      toCents: Infinity,
      taxableCents: slice3,
      ratePct: tier3Rate,
      taxCents: tax3
    }
  ];

  const topRatePct = slice3 > 0 ? tier3Rate : slice2 > 0 ? 2 : 1;

  return {
    baseCents,
    totalCents,
    effectiveRatePct: (totalCents / baseCents) * 100,
    topRatePct,
    rows
  };
}

function calculateIrelandProperty(rawInput = {}) {
  const cfg = normalizeInput(rawInput);
  const priceCents = cfg.priceCents;

  // Stamp Duty base: VAT-exclusive for new builds (13.5% VAT), site value for self-build, full price for second-hand.
  let stampBaseCents = priceCents;
  let vatRemovedCents = 0;
  if (cfg.propertyType === 'new') {
    stampBaseCents = Math.round((priceCents * VAT_RATE_NUM) / VAT_RATE_DEN);
    vatRemovedCents = priceCents - stampBaseCents;
  } else if (cfg.propertyType === 'selfbuild') {
    stampBaseCents = cfg.siteValueCents;
  }

  const stampDuty = computeStampDuty(stampBaseCents, {
    bulkTenPlus: cfg.bulkTenPlus,
    apartmentBlockExempt: cfg.apartmentBlockExempt
  });

  // Central Bank of Ireland LTI & LTV limits
  const ltiMultiple = cfg.buyerType === 'ftb' ? LTI_FTB : LTI_SUBSEQUENT;
  const maxLtiMortgageCents = Math.round(cfg.incomeCents * ltiMultiple);
  const maxLtvMortgageCents = Math.round((priceCents * CBI_MAX_LTV_PCT) / 100);
  const maxMortgageCents = priceCents > 0 ? Math.min(maxLtiMortgageCents, maxLtvMortgageCents) : 0;
  const minStatutoryDepositCents = priceCents - maxLtvMortgageCents;
  const totalDepositRequiredCents = Math.max(0, priceCents - maxMortgageCents);
  const mortgageLtvPct = priceCents > 0 ? (maxMortgageCents / priceCents) * 100 : 0;
  const bindingConstraint = priceCents === 0
    ? 'none'
    : maxLtiMortgageCents < maxLtvMortgageCents
      ? 'lti'
      : 'ltv';
  const ltiShortfallCents = Math.max(0, maxLtvMortgageCents - maxLtiMortgageCents);

  // Help to Buy (HTB)
  const htbCapCents = cfg.htbCapMode === '35k' ? HTB_CAP_ENHANCED_CENTS : HTB_CAP_STANDARD_CENTS;
  const htbTenPctCents = Math.round((priceCents * 10) / 100);
  const minHtbMortgageCents = Math.round((priceCents * HTB_MIN_LTV_PCT) / 100);
  const meetsLtv70 = priceCents > 0 && maxMortgageCents >= minHtbMortgageCents;
  const potentialHtbCents = Math.min(htbCapCents, htbTenPctCents, cfg.taxPaid4YrCents);

  let htbEligible = false;
  let htbReason = 'eligible';
  let htbRefundCents = 0;

  if (priceCents <= 0) {
    htbReason = 'zero_price';
  } else if (cfg.buyerType !== 'ftb') {
    htbReason = 'not_ftb';
  } else if (cfg.propertyType === 'secondhand') {
    htbReason = 'secondhand';
  } else if (priceCents > HTB_PRICE_CAP_CENTS) {
    htbReason = 'over_500k';
  } else if (!meetsLtv70) {
    htbReason = 'below_70_ltv';
  } else {
    htbEligible = true;
    htbRefundCents = potentialHtbCents;
    if (htbRefundCents === 0 && cfg.taxPaid4YrCents === 0) {
      htbReason = 'no_tax_paid';
    }
  }

  const netCashDepositCents = Math.max(0, totalDepositRequiredCents - htbRefundCents);
  const totalCashToCloseCents = netCashDepositCents + stampDuty.totalCents;

  return {
    config: {
      propertyType: cfg.propertyType,
      buyerType: cfg.buyerType,
      priceEur: centsToEur(priceCents),
      siteValueEur: centsToEur(cfg.siteValueCents),
      incomeEur: centsToEur(cfg.incomeCents),
      taxPaid4YrEur: centsToEur(cfg.taxPaid4YrCents),
      htbCapMode: cfg.htbCapMode,
      apartmentBlockExempt: cfg.apartmentBlockExempt,
      bulkTenPlus: cfg.bulkTenPlus
    },
    stampDuty: {
      priceCents,
      vatRemovedCents,
      baseCents: stampDuty.baseCents,
      totalCents: stampDuty.totalCents,
      effectiveRatePct: stampDuty.effectiveRatePct,
      topRatePct: stampDuty.topRatePct,
      rows: stampDuty.rows
    },
    htb: {
      eligible: htbEligible,
      reason: htbReason,
      capCents: htbCapCents,
      tenPctCents: htbTenPctCents,
      taxPaid4YrCents: cfg.taxPaid4YrCents,
      potentialCents: potentialHtbCents,
      refundCents: htbRefundCents,
      minMortgageRequiredCents: minHtbMortgageCents,
      meetsLtv70
    },
    mortgage: {
      ltiMultiple,
      maxLtiMortgageCents,
      maxLtvMortgageCents,
      maxMortgageCents,
      mortgageLtvPct,
      bindingConstraint,
      ltiShortfallCents,
      minStatutoryDepositCents,
      totalDepositRequiredCents,
      netCashDepositCents,
      totalCashToCloseCents
    }
  };
}

const api = {
  LAW_META,
  MAX_PRICE_EUR,
  MAX_INCOME_EUR,
  MAX_TAX_EUR,
  BAND_1_LIMIT_CENTS,
  BAND_2_LIMIT_CENTS,
  HTB_PRICE_CAP_CENTS,
  HTB_CAP_STANDARD_CENTS,
  HTB_CAP_ENHANCED_CENTS,
  LTI_FTB,
  LTI_SUBSEQUENT,
  CBI_MAX_LTV_PCT,
  parseUtcYmd,
  isLawReviewDue,
  toCents,
  centsToEur,
  normalizeInput,
  computeStampDuty,
  calculateIrelandProperty
};

if (typeof window !== 'undefined') {
  window.IEStampHTB = api;
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    ...api
  };
}
