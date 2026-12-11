Case Study: Subscription Customer Retention Analysis

**New-Cohort Retention Appears to Collapse by 50 Points, and Most of the Drop Is an Artifact of the Observation Window**

Cohort and retention analysis, subscription software company, Spreadsheet, more than ten thousand users, 15 monthly cohorts, time spent: 24 hours

Mochamad Fajri Ilham Nurdin, completed October 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a dataset designed to mimic software subscription patterns. It is not real company data, and it is not presented as work experience at any company.*

## Context

A subscription software company for small and medium businesses, two years old with four plans from free to enterprise, is preparing its first fundraising round. The founder needs a retention matrix by sign-up cohort for the pitch material. A figure that collapses under questioning would damage trust in the whole deck, and the presentation is scheduled for the following week. The data only holds the last-active date, not an activity history. So "retained" means the gap from the sign-up date to the last-active date, and this definition tends to overstate.

## Question

"Build a retention matrix by cohort. Investors want to see whether new cohorts retain better than old ones."

## Approach

Cleaning rules were written in order before calculating, including checks that came back zero. When the data was pulled was inferred from the spread of activity dates, because the file doesn't record it. The matrix was built as-is first so the shape of its defect could be seen, then cells outside each cohort's observation window were emptied. Every difference between cohorts was tested by tightening the comparison conditions, the remaining gap was tested on the same calendar month, and every calculation was repeated for paying customers and in revenue terms.

Three approaches were rejected. The first: reading one matrix column from the oldest cohort to the youngest. It is the most natural reading, but the order follows how long each cohort has been observed, not its quality. The second: treating the last measured cell in each row as final. Users who are still active may not have been recorded as active again before the cut-off date. The third: using user count as the only measure. Free users and the biggest customers affect the survival of the business very differently.

## Findings

1. Almost 40% of users were last recorded as active in the same month. That month is when the data was pulled, not a wave of churn. Its count is double the month before, and there is no activity at all after it.
2. The as-is matrix holds 47% cells that were never measured but are written as zero. Those zeros form a perfectly neat staircase, a regularity that cannot come from customer behavior.
3. Most of the 50.2-point drop in month-3 retention between cohorts is an artifact. The range shrinks to 17.0, then 5.2, then 0.8 points as the comparison is limited to cohorts with an equivalent window, and the same pattern appears in month 1 and month 6. The remaining gap comes from the calendar. Among the six comparable cohorts, the May and June 2025 cohorts retained 87.7% at month 3 and the January to April cohorts 92.1% (pooled, weighted by user count; z = 4.5). On the same calendar month, both groups lose users at almost the same rate: 5.7% vs 5.9% a month (Mantel-Haenszel odds ratio 0.98, 95% range 0.88 to 1.11, p = 0.79). That means no evidence of a difference, not proof that they are equal. A model that uses only the calendar month predicts month-3 retention of 91.8% and 87.9%, almost exactly the actual figures. The second-half 2025 cohorts don't differ on the same calendar month either (odds ratio 1.08, p = 0.15).
4. The monthly churn rate across all cohorts rose with the calendar, from 3.2% in March to 10.3% in November 2025, and for paying customers from 0.5% to 6.5%. The rise may be real, or an artifact of the last-active date: the rate multiplied by the months left until the cut-off stays between 0.29 and 0.45 for thirteen months. This pattern raises a suspicion of a recording effect but doesn't prove one. The data can't choose between the two, so subscription status is requested before the presentation.
5. The oldest cohort keeps 52.2% of its users at month 12, 69.8% of paying customers, and 76.0% of its revenue. Free users are 39.8% of that cohort, but 62.0% of those who left. The month-12 figures are still provisional because they are only two months from the cut-off date; at month 9 they are 71.1%, 86.5%, and 90.8%. MRR in the data is the plan's list price, and 58 Enterprise accounts hold 42.8% of that cohort's MRR, so the 95% range for month-12 revenue retention is still 70.6% to 81.3% (delta method; a bootstrap that resamples whole accounts gives 70.4% to 81.0%).

**Figure 1. The as-is retention matrix, 15 cohorts × 15 age columns.**

![gambar 1](images/gambar-1.png)

*Note the staircase edge: each row down loses exactly one month of observation. Gray cells are time that hasn't passed yet, not zero percent retention.*

**Figure 2. Range of month-3 retention between cohorts at four levels of conditions.**

![gambar 2](images/gambar-2.png)

*Each bar is the gap between the highest and lowest cohort. Note how far the range shrinks at each stricter level, and the remaining 5.2 points under the six-month condition used in the answer.*

**Figure 3. User retention and revenue retention of the January 2025 cohort.**

![gambar 3](images/gambar-3.png)

*Only the denominator differs: number of people or number of rupiah. Note the gap widening from month 3 to month 12, as more free users leave.*

**Figure 4. Monthly churn rate, all cohorts combined, by last active month.**

![gambar 4](images/gambar-4.png)

*The last three bars are near the observation edge and mixed with users who haven't been recorded as active again yet, so the last three cells in each matrix row shouldn't be read as final retention. Cells further from the edge can also rise if subscription status shows users who are still subscribed.*

## Answer

No statistical evidence was found that any cohort retains better or worse. Six cohorts with an equal window retained 87% to 93% at month 3. The 4 to 5 point gap of the May and June 2025 cohorts is explained by the calendar months they passed through: on the same month, their churn rate is almost the same as the January to April cohorts' (p = 0.79). The second-half 2025 cohorts don't differ on the same month either (p = 0.15); only their month-6-and-later figures still wait for new data.

## Recommendation

Show month-3 retention for the six comparable cohorts with the comparison conditions. For the January 2025 cohort, show three figures side by side (users, paying customers, revenue), the lower one first, with month 12 marked provisional. State that the same-calendar-month test found no difference between cohorts, and don't claim retention is improving. Before the presentation, request subscription-status data to separate a real rise in churn from a recording artifact; without it, show the trend with both readings. Ask the recording team to explain the ten negative-MRR rows, six of them on the free plan.

## Limits

"Retained" is measured from the last-active date, not subscription status, so it tends to overstate. There's no plan-change history, so it can't be said how many free users eventually paid, and the per-plan findings don't support a decision to drop the free plan. Revenue retention here can't exceed 100%, unlike the measure commonly used in this industry. MRR is the plan's list price when the data was pulled, so revenue retention doesn't capture discounts, upgrades, or downgrades. The data also can't separate users who truly left from users not yet recorded as active again before the cut-off date. The ten negative-MRR rows were excluded; a sensitivity test in the workbook shows the main figures are the same if they are kept.

## Trace

| Conclusion | Robustness | What would overturn it |
|---|---|---|
| The cut-off date (inferred) is the end of the last month | Robust | The export log names another date, or a re-export shows active dates after 31 March 2026 for the same users |
| Most of the drop between cohorts is an artifact | Robust | The July to December 2025 cohorts, once their window is equivalent in September 2026 data, still differ from the first-half cohorts by tens of points |
| Revenue retention is far above user retention | Robust | The recorded MRR is not the MRR at the time the user left, for example free users who left had previously paid |
| The gap between cohorts comes from the calendar month | Tested | Subscription-status data shows churn rates differing between cohorts on the same calendar month |
| Retention is improving or worsening | Not supported | Subscription status data for late 2025 to early 2026, which could separate the calendar effect from cohort quality |

Available artifacts: a 13-sheet workbook with every formula open, from raw data, cleaning, and the matrix to validation, comparison tests, the same-calendar-month test, the cleaning sensitivity test, the cut-off date, and the window-edge check. The cleaning log records eight ordered rules, four zero-result checks, and the basis for inferring the extraction date. The matrix comes in two versions, before and after window limiting, and all 18 validation checks pass. Everything can be shared on request, with absolute figures masked.
