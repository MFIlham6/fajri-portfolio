**The Revenue Target Was About to Be Built from 24.6% Growth, Yet That Growth Was a One-Time Jump in Early 2025**

Revenue forecast, mid-sized company, Spreadsheet, 482 clean financial records from 500 raw rows, 27 months, time spent: 24 hours

Mochamad Fajri Ilham Nurdin, completed October 2026, revised December 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a simulated dataset that mimics the financial records of a mid-sized company. It is not real company data, and it is not presented as work experience at any company.*

## Summary

A mid-sized company planned to set its annual revenue target from the previous year's 24.6% growth. That figure is correct, but breaking it down shows that all of the increase came from a higher number of transactions, and that number rose once in January 2025, then stayed flat for 15 months. This work produces a forecast as a range, one budget figure with its reasoning, and quarterly monitoring triggers.

## Why this report exists

The target figure decides more than the contents of the budget document: it becomes the basis for each team's targets, hiring plans, and the cost ceiling that can be planned. The finance lead asked for one figure for the budget meeting. Too high, and the whole organization chases volume it doesn't yet have capacity for; too low, and resources aren't prepared.

## Data

Financial records for 27 months, five hundred rows, with date, revenue, cost, profit, and five categories. 482 rows remain after cleaning. There is no customer data, no unit count, and no event markers such as campaigns or price changes, and cost is recorded as one combined figure. The last period contains only three months.

## What was done

Year-over-year growth was broken into two components, the number of transactions and the average value per transaction. Monthly transaction counts were then tested for a gradual rise or a one-time jump, and the mechanism was repeated by category. The forecast locks the stable value per transaction and uses the volume level since that jump, with a range from its month-to-month variation. Rejected approach: treating the last three months as an annual point, because as a total it looks like a 74.3% drop when the period is only a quarter of a year. Also rejected: judging cleaning unnecessary because its impact on the total is only 1.4%. In the monthly breakdown, which is the basis of the forecast, eleven of the twelve months shifted, by up to 18.7%. An earlier version of this work used the 26.9% pace as the forecast's upper bound; this version replaces it after the monthly data showed that increase happened once.

**Figure 1. The growth came from the number of transactions, while value per transaction fell.**

![gambar 1](images/gambar-1.png)

*Change in three measures from the first year to the second, calculated from 482 clean rows. Note that the transaction count bar is longer than the revenue bar, and the third bar points the other way.*

**Figure 2. The same period gives three different conclusions, depending on how it is compared.**

![gambar 2](images/gambar-2.png)

*Three ways of comparing January to March of the current year with the year before, all from 482 clean rows. Note that only the blue bar compares equivalent periods, and its direction differs from the bar above it.*

**Figure 3. Transaction count rose once in January 2025, then stayed flat.**

![gambar 3](images/gambar-3.png)

*Transactions per month from 482 records after cleaning, with each period's average line (15.5 in 2024, 19.7 since January 2025). Note that the line steps up once between December 2024 and January 2025, and the bars after it move up and down around the same line through March 2026.*

## Findings

1. Revenue rose 24.6%, transaction count rose 26.9%, and the average value per transaction fell 1.8%. The growth came from volume, and in all five categories the transaction count moved further than value per transaction.
2. The volume increase happened once: an average of 15.5 transactions per month in 2024, then 19.7 since January 2025, with no trend inside either period. The gap between the two levels is real (p = 0.0008). Value per transaction has no trend over 27 months (r = −0.194), averaging Rp 32.3 million, so monthly revenue follows transaction count (r = 0.967).
3. The last period gives three conclusions depending on how it is compared: down 74.3%, up 2.9%, or down 12.8%. Only the third is like for like, and there the transaction count fell 10.4%. The decline in transaction count is not statistically significant (p = 0.59) and comes entirely from Sales; the other four categories rose.
4. Cleaning 18 rows moved the total by only 1.4%, but it moved eleven of the twelve monthly figures of the second year, the largest by 18.7%, so the shape of the curve used for forecasting changed even though the total barely did.

## What changed in the decision

Before the analysis, the target would have been built by extending 24.6% growth. After it, the target is built from two components multiplied: value per transaction, locked because it is stable, and transaction count at its level since January 2025. The result is an estimated range of Rp 6.9 to 8.4 billion for the 12 months from 1 April 2026, with a midpoint of Rp 7.65 billion. The range is not calibrated as a 95% interval. The proposed budget figure is Rp 7.6 billion, set just below the midpoint as a conservative figure. A figure above the range needs a new volume jump like early 2025, whose cause is still unknown. The tracked indicator also changes, from revenue to transactions per quarter: below 50 means volume is falling, above 68 means a new jump. Both are proposed thresholds for an early review, not calibrated limits.

## Limits

The data has no customers or unit counts, so the cause of the January 2025 volume jump can't be confirmed: it could be more customers, existing customers ordering more often, or a change in how records are kept. A 27-month span is too short to claim a seasonal pattern. The level method also can't see a jump before it happens: run in January 2025, it would have forecast Rp 5.1 to 7.0 billion, while the actual figure was Rp 7.56 billion. That is why the quarterly triggers matter as much as the range. The forecast origin of 1 April 2026 is a historical simulation on simulated data, so what can be judged is its assumptions and backtest; the accuracy of its figures cannot be measured yet.

## Trace

An eight-sheet workbook, including the Dashboard that sources all three figures and the Uji Keputusan (decision tests) sheet with the volume levels, range, triggers, and backtest, with every formula visible, a cleaning log that also records four checks that came back zero, the three-component growth breakdown side by side, growth by category, the forecast's assumptions and the conditions that would invalidate it written inside the workbook, and the results of seven validation checks.
