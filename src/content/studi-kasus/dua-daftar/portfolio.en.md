**Two priority lists, both correct**

Renovation decision analysis for a pharmacy chain with 240 stores in 10 cities, based on 24 months of sales data

Mochamad Fajri Ilham Nurdin, November 2026. The organization and its data are fictional, a practice case study.

## Summary

A pharmacy chain with 240 stores sells Rp 643 billion a year and approved Rp 26 billion for renovation, enough for a small part of the 191 stores that haven't been renovated since 2021. Two priority lists of 45 stores each, built correctly from the same data, share only 13 names. I showed that the two answer different questions, read 49 past renovations by why the store had fallen behind, then recommended the 24 stores whose space produces the least as a conditional list, along with what would cancel it.

## Why this report exists

The budget meeting stopped: the retail operations director brought a list of the lowest sales per m², and the development director (who owns the renovation program) brought a list of the deepest two-year declines. The question was "whose list do we use", when what has to be decided is which measure to pursue this year.

## Data

- Store descriptions, 240 rows: format (kiosk, standard, large), floor area, opening year, last renovation year, location type.
- Monthly sales, 5,760 rows: one store in one month, 24 months without calendar dates.
- Past renovations, 49 rows (2023 to 2025): cause of falling behind, cost, sales 12 months before and after.
- Not available: the cause of falling behind and the renovation cost for stores that have never been renovated.

## What was done

I set the goal first (higher sales per m²), filtered out recently renovated stores with a year limit stated as a choice, built a list of the oldest stores for comparison, checked the results of 49 renovations by cause, estimated costs from floor area, then compared two ways of using the budget.

- Rejected: a weighted combined score, because the choice of criteria only moves into weights that can't be challenged.
- Rejected: reading the list length of 45 as the number of stores; the whole list needs Rp 42.34 billion.
- Rejected: guessing why candidate stores fell behind; the column doesn't exist, so I used a range of assumptions.

## Findings

**1. Sales per m² ranks the format.** Kiosks produce Rp 100.7 million per m² over 24 months and large stores Rp 42.2 million, so the lowest-per-m² list holds 26 large stores, 19 standard, and not one of the 60 candidate kiosks.

**2. The increase after renovation differs by cause.** Across 49 past renovations, sales rose 19.4% on average when the store had fallen behind because of its layout or entrance, and 2.7% when it was because of a new competitor or a shrinking catchment; this isn't yet proof of cause and effect.

![figure 1](images/figure-1.png)

*Change in sales 12 months after against before renovation, by cause of falling behind; 49 renovations from 2023 to 2025. Plum: causes inside the store, with a much higher rise; gray: causes outside the store.*

**3. How the budget is used decides the number of stores.** With the same budget, following the ranking fits 24 stores (Rp 25.13 billion) and cheapest first fits 32 stores (Rp 25.07 billion), because cost rises with floor area (120 against 172 m² on average).

## Proposed change in the decision

Before: the meeting chooses whose list to use and reads 45 names as the number of stores to renovate. After: the meeting is asked to decide which measure to pursue; 24 stores follow from how the budget is used and are proposed for conditional approval; the deepest-decline list becomes a watch list.

## Limits

The cause of falling behind isn't recorded for the candidate stores, so the potential extra sales from the 24 stores is written as a range of Rp 2.14 to 15.22 billion a year, not profit. The 2021 year limit and the list length of 45 are assumptions; moving the limit back to 2016 changes 15 of the 45 names. This criterion doesn't reach kiosks at all.

## Trace

Data from gerai.csv, penjualan_bulanan.csv, and renovasi_lalu.csv, 191 candidate stores; the formula for every figure is in the workbook.
