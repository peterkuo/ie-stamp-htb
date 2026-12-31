'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "ie-stamp-htb",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IE",
    "jurisdiction": "Ireland (Office of the Revenue Commissioners)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Office of the Revenue Commissioners (Ireland)",
    "officialUrl": "https://www.revenue.ie/en/property/stamp-duty/calculating-stamp-duty/residential-property.aspx",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Dublin",
    "sources": [
      "Revenue Commissioners (Ireland) — Stamp Duty Rates on Residential Property: 1% up to €1,000,000, 2% €1,000,000–€1,500,000, 6% over €1,500,000 (2% cap for 3+ apartment blocks; 15% flat rate for 10+ bulk houses/duplexes). Charged on VAT-exclusive consideration.",
      "Revenue Commissioners (Ireland) — Help to Buy (HTB) Incentive: First-Time Buyers of new builds / self-builds <= €500,000 with mortgage >= 70% LTV; relief is min(10% of purchase value, €30,000 cap [€35,000 from 7 Oct 2026], 4-year Income Tax & DIRT paid)."
    ],
    "exclusions": [
      "Does not include solicitor conveyancing fees, Land Registry registration fees, property valuation fees, or Central Bank individual lender exception allowances.",
      "Does not cover commercial/non-residential stamp duty (7.5%) or consanguinity relief transfers."
    ],
    "assumptions": [
      "All EUR amounts are computed in exact integer Euro cents with HALF_UP rounding to 2 decimal places.",
      "Default property price basis is VAT-exclusive per Revenue.ie statutory rules; an optional VAT-inclusive 13.5% (÷1.135) mode is provided for developer sticker prices."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "ie-stamp-htb-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "ie2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "propertyPriceEur",
      "type": "money",
      "min": "100",
      "max": "5000000000",
      "default": "400000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "incomeTaxDirt4YrEur",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "35000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "buyerProfile",
      "type": "enum",
      "options": [
        "ftb_new_build",
        "ftb_low_ltv",
        "secondhand_or_mover"
      ],
      "default": "ftb_new_build",
      "privacy": "private",
      "required": true
    },
    {
      "id": "priceVatBasis",
      "type": "enum",
      "options": [
        "vat_exclusive",
        "vat_inclusive_13_5"
      ],
      "default": "vat_exclusive",
      "privacy": "private",
      "required": true
    },
    {
      "id": "htbCapMode",
      "type": "enum",
      "options": [
        "cap_30k",
        "cap_35k"
      ],
      "default": "cap_30k",
      "privacy": "private",
      "required": true
    },
    {
      "id": "stampDutyRegime",
      "type": "enum",
      "options": [
        "standard",
        "apt_block_3plus",
        "bulk_10plus"
      ],
      "default": "standard",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "ie2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "six": "6",
      "ten": "10",
      "fifteen": "15",
      "hundred": "100",
      "thousand": "1000",
      "vatDivisor": "1135",
      "tenThousand": "10000",
      "band1LimitCents": "100000000",
      "band2LimitCents": "150000000",
      "htbPriceCapCents": "50000000",
      "validBuyerProfileTable": {
        "ftb_new_build": "1",
        "ftb_low_ltv": "1",
        "secondhand_or_mover": "1"
      },
      "isFtbEligibleProfileTable": {
        "ftb_new_build": "1",
        "ftb_low_ltv": "0",
        "secondhand_or_mover": "0"
      },
      "validVatBasisTable": {
        "vat_exclusive": "1",
        "vat_inclusive_13_5": "1"
      },
      "isVatInclTable": {
        "vat_exclusive": "0",
        "vat_inclusive_13_5": "1"
      },
      "validHtbCapTable": {
        "cap_30k": "1",
        "cap_35k": "1"
      },
      "htbCapCentsTable": {
        "cap_30k": "3000000",
        "cap_35k": "3500000"
      },
      "validRegimeTable": {
        "standard": "1",
        "apt_block_3plus": "1",
        "bulk_10plus": "1"
      },
      "isAptBlockTable": {
        "standard": "0",
        "apt_block_3plus": "1",
        "bulk_10plus": "0"
      },
      "isBulk10Table": {
        "standard": "0",
        "apt_block_3plus": "0",
        "bulk_10plus": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardPrice",
      "op": "round.clamp",
      "args": [
        "$in.propertyPriceEur"
      ],
      "hardMin": "100",
      "hardMax": "5000000000",
      "errorField": "propertyPriceEur"
    },
    {
      "id": "guardTaxPaid",
      "op": "round.clamp",
      "args": [
        "$in.incomeTaxDirt4YrEur"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "incomeTaxDirt4YrEur"
    },
    {
      "id": "buyerValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBuyerProfileTable",
        "$in.buyerProfile"
      ]
    },
    {
      "id": "guardBuyerProfile",
      "op": "round.clamp",
      "args": [
        "$n.buyerValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "buyerProfile"
    },
    {
      "id": "vatValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validVatBasisTable",
        "$in.priceVatBasis"
      ]
    },
    {
      "id": "guardVatBasis",
      "op": "round.clamp",
      "args": [
        "$n.vatValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "priceVatBasis"
    },
    {
      "id": "htbCapValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validHtbCapTable",
        "$in.htbCapMode"
      ]
    },
    {
      "id": "guardHtbCap",
      "op": "round.clamp",
      "args": [
        "$n.htbCapValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "htbCapMode"
    },
    {
      "id": "regimeValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validRegimeTable",
        "$in.stampDutyRegime"
      ]
    },
    {
      "id": "guardRegime",
      "op": "round.clamp",
      "args": [
        "$n.regimeValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "stampDutyRegime"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "isFtbProfileNum",
      "op": "lookup.exact",
      "args": [
        "$p.isFtbEligibleProfileTable",
        "$in.buyerProfile"
      ],
      "requires": [
        "$n.guardBuyerProfile"
      ]
    },
    {
      "id": "isFtbEligibleProfile",
      "op": "logic.eq",
      "args": [
        "$n.isFtbProfileNum",
        "$p.one"
      ]
    },
    {
      "id": "isVatInclNum",
      "op": "lookup.exact",
      "args": [
        "$p.isVatInclTable",
        "$in.priceVatBasis"
      ],
      "requires": [
        "$n.guardVatBasis"
      ]
    },
    {
      "id": "isVatIncl",
      "op": "logic.eq",
      "args": [
        "$n.isVatInclNum",
        "$p.one"
      ]
    },
    {
      "id": "isAptBlockNum",
      "op": "lookup.exact",
      "args": [
        "$p.isAptBlockTable",
        "$in.stampDutyRegime"
      ],
      "requires": [
        "$n.guardRegime"
      ]
    },
    {
      "id": "isAptBlock",
      "op": "logic.eq",
      "args": [
        "$n.isAptBlockNum",
        "$p.one"
      ]
    },
    {
      "id": "isBulk10Num",
      "op": "lookup.exact",
      "args": [
        "$p.isBulk10Table",
        "$in.stampDutyRegime"
      ],
      "requires": [
        "$n.guardRegime"
      ]
    },
    {
      "id": "isBulk10",
      "op": "logic.eq",
      "args": [
        "$n.isBulk10Num",
        "$p.one"
      ]
    },
    {
      "id": "vatExclFromIncl",
      "op": "math.mulDivRound",
      "args": [
        "$in.propertyPriceEur",
        "$p.thousand",
        "$p.vatDivisor"
      ],
      "requires": [
        "$n.guardPrice",
        "$n.guardTaxPaid"
      ]
    },
    {
      "id": "stampDutyBaseRaw",
      "op": "logic.if",
      "args": [
        "$n.isVatIncl",
        "$n.vatExclFromIncl",
        "$in.propertyPriceEur"
      ]
    },
    {
      "id": "stampDutyBaseEur",
      "op": "math.add",
      "args": [
        "$n.stampDutyBaseRaw",
        "$p.zero"
      ]
    },
    {
      "id": "vatRemovedEur",
      "op": "math.sub",
      "args": [
        "$in.propertyPriceEur",
        "$n.stampDutyBaseEur"
      ]
    },
    {
      "id": "tier1Taxable",
      "op": "math.min",
      "args": [
        "$n.stampDutyBaseEur",
        "$p.band1LimitCents"
      ]
    },
    {
      "id": "baseCapped1500k",
      "op": "math.min",
      "args": [
        "$n.stampDutyBaseEur",
        "$p.band2LimitCents"
      ]
    },
    {
      "id": "tier2Diff",
      "op": "math.sub",
      "args": [
        "$n.baseCapped1500k",
        "$p.band1LimitCents"
      ]
    },
    {
      "id": "tier2Taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.tier2Diff"
      ]
    },
    {
      "id": "tier3Diff",
      "op": "math.sub",
      "args": [
        "$n.stampDutyBaseEur",
        "$p.band2LimitCents"
      ]
    },
    {
      "id": "tier3Taxable",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.tier3Diff"
      ]
    },
    {
      "id": "tier3RatePct",
      "op": "logic.if",
      "args": [
        "$n.isAptBlock",
        "$p.two",
        "$p.six"
      ]
    },
    {
      "id": "tier1DutyRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.tier1Taxable",
        "$p.one",
        "$p.hundred"
      ]
    },
    {
      "id": "tier2DutyRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.tier2Taxable",
        "$p.two",
        "$p.hundred"
      ]
    },
    {
      "id": "tier3DutyRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.tier3Taxable",
        "$n.tier3RatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "progDuty12",
      "op": "math.add",
      "args": [
        "$n.tier1DutyRaw",
        "$n.tier2DutyRaw"
      ]
    },
    {
      "id": "progDutyTotal",
      "op": "math.add",
      "args": [
        "$n.progDuty12",
        "$n.tier3DutyRaw"
      ]
    },
    {
      "id": "bulkDutyTotal",
      "op": "math.mulDivRound",
      "args": [
        "$n.stampDutyBaseEur",
        "$p.fifteen",
        "$p.hundred"
      ]
    },
    {
      "id": "tier1DutyEur",
      "op": "logic.if",
      "args": [
        "$n.isBulk10",
        "$n.zeroVal",
        "$n.tier1DutyRaw"
      ]
    },
    {
      "id": "tier2DutyEur",
      "op": "logic.if",
      "args": [
        "$n.isBulk10",
        "$n.zeroVal",
        "$n.tier2DutyRaw"
      ]
    },
    {
      "id": "tier3DutyEur",
      "op": "logic.if",
      "args": [
        "$n.isBulk10",
        "$n.zeroVal",
        "$n.tier3DutyRaw"
      ]
    },
    {
      "id": "bulkDutyEur",
      "op": "logic.if",
      "args": [
        "$n.isBulk10",
        "$n.bulkDutyTotal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "stampDutyEur",
      "op": "logic.if",
      "args": [
        "$n.isBulk10",
        "$n.bulkDutyTotal",
        "$n.progDutyTotal"
      ]
    },
    {
      "id": "effectiveDutyRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.stampDutyEur",
        "$p.tenThousand",
        "$n.stampDutyBaseEur"
      ]
    },
    {
      "id": "priceWithinHtbCap",
      "op": "logic.lte",
      "args": [
        "$in.propertyPriceEur",
        "$p.htbPriceCapCents"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "notBulk10",
      "op": "logic.not",
      "args": [
        "$n.isBulk10"
      ]
    },
    {
      "id": "htbProfileAndPrice",
      "op": "logic.and",
      "args": [
        "$n.isFtbEligibleProfile",
        "$n.priceWithinHtbCap"
      ]
    },
    {
      "id": "htbEligible",
      "op": "logic.and",
      "args": [
        "$n.htbProfileAndPrice",
        "$n.notBulk10"
      ]
    },
    {
      "id": "htbTenPctEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.propertyPriceEur",
        "$p.ten",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "htbCapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.htbCapCentsTable",
        "$in.htbCapMode"
      ],
      "requires": [
        "$n.guardHtbCap"
      ]
    },
    {
      "id": "htbCapEur",
      "op": "math.add",
      "args": [
        "$n.htbCapRaw",
        "$p.zero"
      ]
    },
    {
      "id": "htbMinCapAndTen",
      "op": "math.min",
      "args": [
        "$n.htbCapEur",
        "$n.htbTenPctEur"
      ]
    },
    {
      "id": "htbPotentialEur",
      "op": "math.min",
      "args": [
        "$n.htbMinCapAndTen",
        "$in.incomeTaxDirt4YrEur"
      ],
      "requires": [
        "$n.guardTaxPaid"
      ]
    },
    {
      "id": "htbGrantEur",
      "op": "logic.if",
      "args": [
        "$n.htbEligible",
        "$n.htbPotentialEur",
        "$n.zeroVal"
      ]
    },
    {
      "id": "minDeposit10PctEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.propertyPriceEur",
        "$p.ten",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "netDepositDiff",
      "op": "math.sub",
      "args": [
        "$n.minDeposit10PctEur",
        "$n.htbGrantEur"
      ]
    },
    {
      "id": "netCashDepositEur",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.netDepositDiff"
      ]
    },
    {
      "id": "upfrontCashNeededEur",
      "op": "math.add",
      "args": [
        "$n.netCashDepositEur",
        "$n.stampDutyEur"
      ]
    }
  ],
  "outputs": [
    {
      "id": "stampDutyBaseEur",
      "ref": "$n.stampDutyBaseEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "vatRemovedEur",
      "ref": "$n.vatRemovedEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "tier1DutyEur",
      "ref": "$n.tier1DutyEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "tier2DutyEur",
      "ref": "$n.tier2DutyEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "tier3DutyEur",
      "ref": "$n.tier3DutyEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "bulkDutyEur",
      "ref": "$n.bulkDutyEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "stampDutyEur",
      "ref": "$n.stampDutyEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "effectiveDutyRateBps",
      "ref": "$n.effectiveDutyRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "htbEligible",
      "ref": "$n.htbEligible",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "htbCapEur",
      "ref": "$n.htbCapEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "htbTenPctEur",
      "ref": "$n.htbTenPctEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "htbGrantEur",
      "ref": "$n.htbGrantEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "minDeposit10PctEur",
      "ref": "$n.minDeposit10PctEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "netCashDepositEur",
      "ref": "$n.netCashDepositEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "upfrontCashNeededEur",
      "ref": "$n.upfrontCashNeededEur",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
