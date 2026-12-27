'use strict';

const messages = {
  "en": {
    "name": "English (Ireland)",
    "appTitle": "IE Stamp Duty & HTB",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Irish rules",
    "close": "Close",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "This offline HTML file never updates itself, even online. Download again from the site for future Irish Budget updates.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "share": "Share",
    "shareCopied": "Summary & link copied.",
    "shareFailed": "Unable to copy — select the summary text manually.",
    "clear": "Reset",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "propertyTypeHeading": "Property type",
    "buyerStatusHeading": "Buyer status (Central Bank & HTB)",
    "priceLabel": "Property purchase price / valuation",
    "siteValueLabel": "Site purchase value (Stamp Duty base)",
    "incomeLabel": "Gross annual household income",
    "taxPaidLabel": "4-year Income Tax & DIRT paid",
    "exceptionsHeading": "Contract date & special exemptions",
    "htbCapLabel": "Help to Buy (HTB) statutory cap",
    "aptBlockLabel": "Apartment block (3+ units · max 2% Stamp Duty)",
    "bulkBuyLabel": "Bulk purchase (10+ houses/duplexes · 15% rate)",
    "tabInputs": "Inputs",
    "tabBreakdown": "Breakdown & Cash",
    "kpiStampLabel": "Stamp Duty",
    "kpiHtbLabel": "HTB Refund",
    "kpiLoanLabel": "Max Mortgage",
    "stampHeroLabel": "Estimated Stamp Duty",
    "htbHeroLabel": "Help to Buy (HTB)",
    "loanHeroLabel": "Max Mortgage",
    "cashHeroLabel": "Upfront Cash Needed",
    "breakdownTitle": "Stamp Duty & HTB breakdown",
    "colBand": "Tier",
    "colSlice": "Taxable",
    "colRate": "Rate",
    "colTax": "Duty",
    "cbiHeading": "Central Bank LTI & deposit check",
    "copySummary": "Copy summary",
    "printSummary": "Print A4",
    "resetBtn": "Reset",
    "loadSampleBtn": "Sample",
    "undo": "Undo",
    "resetToast": "Reset to €400,000 New Build First-Time Buyer.",
    "sampleToast": "Loaded €425,000 New Build FTB sample.",
    "undoneToast": "Previous values restored.",
    "disclaimerShort": "For local estimation only — not formal legal, tax, or mortgage advice. Based on Revenue.ie & Central Bank of Ireland 2025–2026 rules; verify with your solicitor or Revenue before signing.",
    "helpRulesTitle": "Irish rules & sources (IE · 2025–2026)",
    "helpDisclaimerTitle": "Important legal & tax disclaimer"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const base = String(tag).toLowerCase().replaceAll('_', '-').split('-')[0];
  if (base === 'en') return 'en';
}

function detectLanguage() {
  return 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
