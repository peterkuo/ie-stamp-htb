# LAW-SPEC: Ireland 2026 Residential Stamp Duty & Help to Buy (`ie-stamp-htb`)

## 1. Metadata & Effective Window
- **App Slug**: `ie-stamp-htb`
- **Jurisdiction**: Ireland (IE — Office of the Revenue Commissioners)
- **Statute / Scheme**: Stamp Duties Consolidation Act 1999 (Residential 1% / 2% / 6% Progressive Tiers) & Help to Buy (HTB) Incentive (10% up to €30,000 for <= €500,000 New Builds; Raised to €35,000 from 7 Oct 2026)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Office of the Revenue Commissioners (Ireland) | Stamp Duty Rates on Residential Property (1% to €1m, 2% €1m–€1.5m, 6% Over €1.5m) | https://www.revenue.ie/en/property/stamp-duty/calculating-stamp-duty/residential-property.aspx |
| S2 | Office of the Revenue Commissioners (Ireland) | Help to Buy (HTB) Scheme — First-Time Buyer New Build Relief (10% / €30,000 Cap, €500,000 Price Limit) | https://www.revenue.ie/en/property/help-to-buy-incentive/index.aspx |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `propertyPriceEur` | number | `> 0` | `400000` | VAT-exclusive residential purchase price in EUR. |
| `isFirstTimeBuyerNewBuild` | boolean | `true` \| `false` | `true` | Required for Help to Buy (HTB) eligibility alongside `propertyPriceEur <= 500000`. |
| `incomeTaxDirt4YrEur` | number | `>= 0` | `35000` | Total Irish Income Tax + DIRT paid over the previous 4 tax years. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Residential Stamp Duty Progressive Brackets (S1)**:
   - `€0 – €1,000,000`: **`1%`**
   - `€1,000,000 – €1,500,000`: **`2%`**
   - `Over €1,500,000`: **`6%`**
2. **Help to Buy (HTB, S2)**:
   - Eligible only if `isFirstTimeBuyerNewBuild == true` and `propertyPriceEur <= 500000`.
   - Grant = `min(30000, propertyPriceEur * 0.10, incomeTaxDirt4YrEur)` (contracts up to 6 Oct 2026; cap raised to `€35,000` from 7 Oct 2026 under Budget 2027).

### 3.3 Exact Calculation Algorithm
```text
t1 = min(propertyPriceEur, 1000000) * 0.01
t2 = max(0, min(propertyPriceEur, 1500000) - 1000000) * 0.02
t3 = max(0, propertyPriceEur - 1500000) * 0.06
stampDutyEur = round2(t1 + t2 + t3)
htbGrantEur = (isFirstTimeBuyerNewBuild and propertyPriceEur <= 500000) ? round2(min(30000, propertyPriceEur * 0.10, incomeTaxDirt4YrEur)) : 0
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (€400,000 FTB new build, €35k tax paid -> Stamp €4,000; HTB €30,000 cap)**: `propertyPriceEur=400000, isFirstTimeBuyerNewBuild=true, incomeTaxDirt4YrEur=35000, stampDutyEur=4000, htbGrantEur=30000` (S1, S2).
2. **Case 2 (€250,000 FTB new build, €30k tax paid -> Stamp €2,500; HTB 10% = €25,000)**: `propertyPriceEur=250000, isFirstTimeBuyerNewBuild=true, incomeTaxDirt4YrEur=30000, stampDutyEur=2500, htbGrantEur=25000` (S2).
3. **Case 3 (€550,000 new build > €500k HTB limit -> Stamp €5,500; HTB €0)**: `propertyPriceEur=550000, isFirstTimeBuyerNewBuild=true, incomeTaxDirt4YrEur=40000, stampDutyEur=5500, htbGrantEur=0` (S2).
4. **Case 4 (€1,200,000 residential -> 1M×1% + 200k×2% = €14,000)**: `propertyPriceEur=1200000, isFirstTimeBuyerNewBuild=false, stampDutyEur=14000, htbGrantEur=0` (S1).
5. **Case 5 (€2,000,000 residential -> 1M×1% + 500k×2% + 500k×6% = €50,000)**: `propertyPriceEur=2000000, isFirstTimeBuyerNewBuild=false, stampDutyEur=50000, htbGrantEur=0` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): `calc.js` (lines 184-188) divides purchase price by `1.135` (assuming VAT-inclusive price) for default `propertyType='new'` (`app.js` line 6), producing `€3,524.23 / €2,202.64 / €4,845.82` stamp duty on Cases 1-3 vs LAW-SPEC VAT-exclusive `€4,000 / €2,500 / €5,500` (HTB `€30,000/€25,000/€0` and secondhand Cases 4-5 `€14,000/€50,000` match).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Ireland 2026 residential stamp duty (1%/2%/6% at €1m/€1.5m) and Help to Buy (10% up to €30k, €500k cap) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js divides new-build price by 1.135 (VAT-inclusive assumption) producing €3,524.23/€2,202.64/€4,845.82 on Cases 1-3 vs VAT-exclusive €4,000/€2,500/€5,500; HTB and Cases 4-5 match. | S1, S2 |
