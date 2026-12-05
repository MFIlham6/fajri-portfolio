**Eid Branch Priorities Were About to Come from a POS Export, Yet Its Total Was 23.6% Too High**

Retail sales analysis, ten-branch retail chain, Spreadsheet, 4,112 clean 2025 rows from 5,145 raw rows

Mochamad Fajri Ilham Nurdin, completed October 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a simulated dataset that mimics the sales patterns of a multi-branch retailer. It is not real company data, and it is not presented as work experience at any company.*

## Summary

A ten-branch retail chain needed to decide which branches to prepare first for its biggest shopping period. The only material was one raw export from the point-of-sale system. Adding up that file as it was gives a total 23.6% higher than the 2025 total before row cleaning, because the export also contained rows from outside 2025. This analysis separates the period problem from the data-quality problem, then checks which conclusions still hold once both are fixed. The result: only two branches lead clearly on full-year sales. That lead isn't enough to set Eid stock and staff, because the branch order in Ramadan is different and the branches have almost the same number of rows.

## Why this report exists

In this case scenario, the head of operations had to decide which branches get extra stock and staff first, and when to run the promotion. There was one night to do it, with no analyst team and no comparison report. Reading the order from the raw total would have included Rp 4.78 billion from out-of-period rows and put the wrong branch in third place.

## Data

Point-of-sale export: 5,145 rows, nine columns, ten branches, four product categories. The dates run into 2026, past the period in question. There is no cost column, promotion flag, stock data, or transaction ID, and only one year of relevant data.

## What was done

1. The period was limited first, and data quality was checked after. The reason: out-of-period rows added 23.6% to the total, while all the problem rows inside 2025 came to only 1.09% (both measured against the raw 2025 total).
2. Anomalies were checked by comparing Qty × Price with TotalSales. The TotalSales column holds no negative values at all, even though seven rows have a negative Qty or Price. Checking TotalSales alone would let all seven through.
3. Months were compared on the average per calendar day. Monthly totals are unfair to February, which has only 28 days.
4. Every conclusion was checked again: the start-of-month effect was split by month and compared with five other date windows, the month ranking was checked with the median and the daily spread, the start-of-month surge was checked against the product mix, and the branch order was checked in March 2025 (Ramadan). All of these checks are in the Uji Keputusan tab.

**Figure 1. The total swelled by almost a quarter because the period was not limited.**

![gambar 1](images/gambar-1.png)

*Steps from the raw export total of 5,145 rows to the clean 2025 total (Rp million). The bar for rows outside 2025 is far taller than the two bars for problem rows (duplicates and inconsistent rows).*

**Figure 2. Only the top two branches stand clearly apart from the rest.**

![gambar 2](images/gambar-2.png)

*Clean 2025 net sales by branch, one dot per branch, from 4,112 rows. The gap between Medan's blue dot and the highest gray dot, Surabaya Central, is much wider than the gaps between the gray dots.*

**Figure 3. February looks weak by monthly total but strong by daily average.**

![gambar 3](images/gambar-3.png)

*Each 2025 month's gap from its average, measured by monthly total and by average per calendar day, from 4,112 rows. February is below zero by total (gray bar) but above zero by daily average (blue bar). Eleven of the twelve months change rank, but apart from February they move only one or two places. The full ranking is in the table under the Dashboard tab. Daily sales vary a lot, so the month ranking is read as an indication.*

**Figure 4. Days 1 to 5 and days 21 to 25 are both above the daily average.**

![gambar 4](images/gambar-4.png)

*Gap between each date window's daily average and the daily average for all of 2025, from 4,112 rows. The blue bars for days 1 to 5 and days 21 to 25 are almost the same length. At the 5% significance level, the gap between days 1 to 5 and the rest of the month is not proven significant (Welch t-test, t = 1.61, p = 0.11). The split by month, including the February and November surges, is in the Dashboard tab's data table.*

## Findings

1. Yogyakarta (Rp 2,456.3 million) and Medan (Rp 2,392.3 million) lead third place by Rp 321.9 million. The next five branches are only Rp 119.4 million apart, narrower than the gap above them and the Rp 155.6 million gap to 8th place. 8th and 9th place differ by Rp 18.6 million, and Makassar sits Rp 188.6 million below them.
2. The lead of Yogyakarta and Medan comes from the average sales value per row (Rp 5.7 and 5.6 million, against Rp 4.3 to 5.0 million at other branches). Their row counts are similar to other branches (369 to 430), but without an invoice ID a row isn't necessarily a transaction or a workload. So the rupiah ranking and operational readiness are kept apart.
3. In March 2025 (Ramadan, Eid on 31 March), Semarang leads with Rp 261.3 million, followed by Yogyakarta and Medan, while Surabaya Central drops to 7th place. Each branch has only 29 to 40 rows in that month.
4. Of 5,145 rows, 1,000 fall outside the period, worth Rp 4,776,925,000: 995 rows from January to March 2026 and 5 rows with scattered dates.
5. Seven 2025 rows have a negative Qty or Price while TotalSales stays positive, worth Rp 144,287,500. Five have a negative Qty, a pattern like returns; two have a negative Price, a pattern like a sign error. This anomaly is invisible if only the TotalSales column is checked.
6. Cleaning changed the total by only 1.09%, but that was enough to swap two pairs of branch rankings that differ by Rp 31.4 million and Rp 18.6 million.
7. February ranks 9th by monthly total but 2nd by daily average. By daily median, February ranks 5th, because its average is lifted by a few days with high sales. It is still wrong to call February a quiet month. January leads by all three measures, but daily sales vary a lot, so differences in average between months are treated as an indication, not as proof that a month is consistently higher.
8. Days 1 to 5 are on average 13.7% higher than the rest of the month, but days 21 to 25 are almost as strong (+10.2% against the all-day average, days 1 to 5 +11.2%). The start-of-month surge comes almost entirely from February and November, when the average sales value per row nearly doubles (Rp 8.5 and 8.1 million, against about Rp 4.5 million in the rest of the month). Qty per row is almost the same, while the share of Electronics rows rises from about 22% to 35 to 37%. Across 2025, an Electronics row is worth Rp 15.9 million on average and other categories Rp 1.4 million, so this shift in share is enough to raise the average per row. In early February and November, the Electronics rows themselves are also worth more (Rp 19.9 to 21.7 million, against Rp 15.4 to 16.1 million in the rest of the month). Without those two months, the start of the month is 2.5% lower. At the 5% significance level, the gaps between the start of the month and the rest (Welch t-test, t = 1.61, p = 0.11) and between weekends and weekdays (+4.0%, t = 0.56, p = 0.58) are not proven significant. This doesn't mean there is no effect, but the data isn't enough to set a promotion schedule.

## What changed in the decision

Read from the raw total, the ten branches would be ranked as ten priority levels, Surabaya East would sit in third place, and February would look like a quiet month. After cleaning, only the top two branches are far enough ahead to be the first priority in the Eid evaluation. The five middle branches (places 3 to 7) are only Rp 119.4 million apart, so they are treated as one priority group. Stock and staff allocation can't be derived from this figure yet, because the Ramadan order is different and the branches have almost the same number of rows. For the promotion, days 1 to 5 and days 21 to 25 need to be tested together before either becomes a rule.

## Limits

There is no cost data, so there are no conclusions about profitability. There is no promotion flag, so the cause of the February and November surges cannot be confirmed. Without an invoice or customer ID, the number of buyers isn't visible, so the payday idea can't be accepted or rejected yet. The branch order in March 2025 rests on only 29 to 40 rows per branch. There is no stock data or transaction ID, so stock and staff needs can't be calculated yet. One year of data is not enough to claim a seasonal pattern. The inconsistent rows are removed as a cleaning assumption. If they turn out to be valid returns, their value must be recorded as negative, and Surabaya East drops from 4th to 7th place. The top two branches do not change.

## Trace

A seven-tab workbook with every formula visible, including a Cleaning Log that records the rupiah impact of each cleaning step, a Dashboard tab, and an Uji Keputusan tab for the extra checks. The decision log records the assumptions and the data that was left out.
