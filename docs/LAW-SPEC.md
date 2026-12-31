# LAW-SPEC: Ireland 2026 Residential Stamp Duty & Help to Buy (`ie-stamp-htb`)

## 1. Metadata & Effective Window
- **App Slug**: `ie-stamp-htb`
- **Jurisdiction**: Ireland (IE — Office of the Revenue Commissioners)
- **Statute / Scheme**: Stamp Duties Consolidation Act 1999 (Residential 1% / 2% / 6% Progressive Tiers; 3+ Apartment Block 2% Cap; 10+ Bulk Houses 15% Flat Rate) & Help to Buy (HTB) Incentive (10% up to €30,000 for <= €500,000 New Builds; Raised to €35,000 from 7 Oct 2026)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); exact integer cents rounded HALF_UP to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Office of the Revenue Commissioners (Ireland) | Stamp Duty Rates on Residential Property (1% to €1m, 2% €1m–€1.5m, 6% Over €1.5m; 3+ Apt Block 2% Cap; 10+ Bulk Houses 15%) | https://www.revenue.ie/en/property/stamp-duty/calculating-stamp-duty/residential-property.aspx |
| S2 | Office of the Revenue Commissioners (Ireland) | Help to Buy (HTB) Scheme — First-Time Buyer New Build Relief (10% / €30,000 Cap, €500,000 Price Limit, >= 70% LTV Floor) | https://www.revenue.ie/en/property/help-to-buy-incentive/index.aspx |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `propertyPriceEur` | money | `1.00` .. `50000000.00` | `400000.00` | Ungrouped EUR amount (<= 2 dp). Default basis is VAT-exclusive residential purchase price. |
| `incomeTaxDirt4YrEur` | money | `0.00` .. `5000000.00` | `35000.00` | Total Irish Income Tax + DIRT paid over the previous 4 tax years (excludes USC/PRSI). |
| `buyerProfile` | enum | `ftb_new_build` \| `ftb_low_ltv` \| `secondhand_or_mover` | `ftb_new_build` | HTB requires `ftb_new_build` (First-Time Buyer of new build / self-build with mortgage >= 70% LTV). |
| `priceVatBasis` | enum | `vat_exclusive` \| `vat_inclusive_13_5` | `vat_exclusive` | Statutory Stamp Duty base is VAT-exclusive; optional `vat_inclusive_13_5` strips 13.5% VAT (`÷ 1.135`) for Stamp Duty base only. |
| `htbCapMode` | enum | `cap_30k` \| `cap_35k` | `cap_30k` | Standard €30,000 cap (contracts up to 6 Oct 2026) or €35,000 cap (contracts from 7 Oct 2026). |
| `stampDutyRegime` | enum | `standard` \| `apt_block_3plus` \| `bulk_10plus` | `standard` | Standard 1%/2%/6%, 3+ apartment block 2% cap over €1.5M, or 15% flat rate on 10+ bulk houses/duplexes. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Residential Stamp Duty Progressive Brackets (S1)**:
   - `€0 – €1,000,000`: **`1%`**
   - `€1,000,000 – €1,500,000`: **`2%`**
   - `Over €1,500,000`: **`6%`** (`2%` if `apt_block_3plus`; flat `15%` on full base if `bulk_10plus`)
   - Stamp Duty applies to the **VAT-exclusive** consideration (`stampDutyBaseEur = propertyPriceEur` when `priceVatBasis == vat_exclusive`, or `round2(propertyPriceEur * 1000 / 1135)` when `priceVatBasis == vat_inclusive_13_5`).
2. **Help to Buy (HTB, S2)**:
   - Eligible only if `buyerProfile == ftb_new_build` (FTB new build with >= 70% LTV), `propertyPriceEur <= 500000.00`, and `stampDutyRegime != bulk_10plus`.
   - Grant = `min(htbCapEur, round2(propertyPriceEur * 0.10), incomeTaxDirt4YrEur)` where `htbCapEur = 30000.00` (`cap_30k`) or `35000.00` (`cap_35k`).

### 3.3 Exact Calculation Algorithm
```text
stampDutyBaseEur = (priceVatBasis == vat_inclusive_13_5) ? round2(propertyPriceEur * 1000 / 1135) : propertyPriceEur
vatRemovedEur    = propertyPriceEur - stampDutyBaseEur

if stampDutyRegime == bulk_10plus:
  stampDutyEur = round2(stampDutyBaseEur * 0.15)
else:
  t1 = round2(min(stampDutyBaseEur, 1000000) * 0.01)
  t2 = round2(max(0, min(stampDutyBaseEur, 1500000) - 1000000) * 0.02)
  t3Rate = (stampDutyRegime == apt_block_3plus) ? 0.02 : 0.06
  t3 = round2(max(0, stampDutyBaseEur - 1500000) * t3Rate)
  stampDutyEur = t1 + t2 + t3

htbEligible = (buyerProfile == ftb_new_build) and (propertyPriceEur <= 500000) and (stampDutyRegime != bulk_10plus)
htbCapEur   = (htbCapMode == cap_35k) ? 35000 : 30000
htbGrantEur = htbEligible ? min(htbCapEur, round2(propertyPriceEur * 0.10), incomeTaxDirt4YrEur) : 0

minDeposit10PctEur  = round2(propertyPriceEur * 0.10)
netCashDepositEur   = max(0, minDeposit10PctEur - htbGrantEur)
upfrontCashNeededEur = netCashDepositEur + stampDutyEur
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (€400,000 FTB new build, VAT-excl., €35k tax paid -> Stamp €4,000; HTB €30,000 cap)**: `propertyPriceEur=400000.00, buyerProfile=ftb_new_build, incomeTaxDirt4YrEur=35000.00, stampDutyEur=4000.00, htbGrantEur=30000.00` (S1, S2).
2. **Case 2 (€250,000 FTB new build, VAT-excl., €30k tax paid -> Stamp €2,500; HTB 10% = €25,000)**: `propertyPriceEur=250000.00, buyerProfile=ftb_new_build, incomeTaxDirt4YrEur=30000.00, stampDutyEur=2500.00, htbGrantEur=25000.00` (S2).
3. **Case 3 (€550,000 new build > €500k HTB limit, VAT-excl. -> Stamp €5,500; HTB €0)**: `propertyPriceEur=550000.00, buyerProfile=ftb_new_build, incomeTaxDirt4YrEur=40000.00, stampDutyEur=5500.00, htbGrantEur=0.00` (S2).
4. **Case 4 (€1,200,000 residential -> 1M×1% + 200k×2% = €14,000)**: `propertyPriceEur=1200000.00, buyerProfile=secondhand_or_mover, stampDutyEur=14000.00, htbGrantEur=0.00` (S1).
5. **Case 5 (€2,000,000 residential -> 1M×1% + 500k×2% + 500k×6% = €50,000)**: `propertyPriceEur=2000000.00, buyerProfile=secondhand_or_mover, stampDutyEur=50000.00, htbGrantEur=0.00` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Ireland 2026 residential stamp duty (1%/2%/6% at €1m/€1.5m) and Help to Buy (10% up to €30k, €500k cap) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js divides new-build price by 1.135 (VAT-inclusive assumption) producing €3,524.23/€2,202.64/€4,845.82 on Cases 1-3 vs VAT-exclusive €4,000/€2,500/€5,500; HTB and Cases 4-5 match. | S1, S2 |
| 2026-12-31 | t1-upgrade-v1.2 | `verified-enacted-in-force` | Fixed VAT-exclusive default in calculator-kit v1.2 single-source descriptor (`v003`), added explicit optional 13.5% VAT-inclusive toggle, 70% LTV floor, €30k/€35k HTB cap, and 34 independent Oracle cases; promoted to R0-VERIFIED. | S1, S2 |
