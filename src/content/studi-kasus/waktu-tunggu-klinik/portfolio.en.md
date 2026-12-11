Case Study: Healthcare Waiting Times

**Branch Rankings Can Arise by Chance, and One Unit with a Shorter Waiting Time Needs Further Investigation**

Patient waiting-time analysis, eight-branch clinic network, Spreadsheet, 744 clean visits from 782 raw rows, time spent: 24 hours

Mochamad Fajri Ilham Nurdin, completed October 2026, revised December 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a dataset designed to mimic clinic visit patterns. It is not real company data, and it is not presented as work experience at any company.*

## Context

A clinic network with eight branches keeps receiving complaints about patient waiting times. Management wants to know where the problem is before deciding to add doctors. There are two risks. First, staff placed at the wrong branch become a running cost that doesn't resolve the complaints. Second, waiting-time analysis almost always ends up asking about particular clinicians, and a wrong conclusion there sticks to a person. The data records neither the visit time nor the number of doctors on duty per session, even though both are the most natural explanations for long queues.

## Question

"Which branch has the longest waiting time? We want to prioritize adding doctors there."

## Approach

Cleaning rules were written in order before calculating, including checks that came back zero and checks for overlap between rules. The spread of the data was measured first to know how many observations are needed before an average is fit to compare. Every average is written together with its number of observations. Differences between groups were tested by permuting the group labels while keeping the group sizes. The number of permutations differs by test: 2,000 for branches, departments, and clinicians, then 5,000 and 20,000 for the 37-unit test, because the probability measured there is much smaller. The same test was run on every grouping, including ones whose results support the finding. A group that stood out after the data was opened was tested against all similar groups at once, then other explanations were controlled one by one.

Four approaches were rejected. The first: ranking the groups and reporting the top one. It answers the question most directly, but a ranking can always be built, even when every group is equal. The second: accepting the grouping that separates most sharply as the finding. More groups means each group is smaller, and small groups produce extreme values more often. The third: calculating relationships between measures on all the data. Small groups pull those relationships along, so a spurious link sounds like a test result. The fourth: delivering conclusions that name individuals. The data allows it, but the cause of the differences is unknown. A mistake about a budget can be corrected; a mistake about a person may not be.

## Findings

1. Branch rankings can arise by chance. The highest and lowest branches differ by 4.0 minutes, and 31.8% of 2,000 label permutations produce a gap that large or larger. Departments show the same pattern (2.6 minutes, 33.4%). The share of patients waiting more than 30 minutes doesn't differ either (29.9% to 45.3% per branch, chi-square p = 0.20).
2. The gap between clinicians (16.8 minutes, 0.7% of permutations) comes from one unit, the Bekasi General Practice Unit: 38 visits, averaging 17.3 minutes against 25.1 minutes in other units. Because this unit was spotted after the data was opened, the test covers all 37 branch and department units at once: 0.13% of 20,000 permutations produce any unit that far off (0.1% at 5,000). Its consultation length is 13.3 minutes, similar to general practice at other branches, and the gap stays at 7.3 minutes after consultation length is taken into account.
3. Without that unit, differences between clinicians can no longer be told apart from chance: the range is 12.9 minutes and 21.9% of permutations reach it. Person by person, nobody stands out alone once all 39 clinicians are taken into account (8.2%). The unit is served by only two clinicians with almost the same results (16.8 and 17.7 minutes), so the unit effect cannot yet be separated from the effects of the two clinicians.
4. The recorded volume is too thin to judge queues, and other explanations are not proven. The log records an average of 1.6 visits per day across eight branches; 611 of 676 branch-days contain only one visit, and waiting time doesn't rise on busier days. Day of week (p = 0.97), monthly trend (−0.06 minutes per month, p = 0.65), and consultation length per visit (+0.08) give no evidence of a relationship yet. Waiting times are close to a uniform distribution between 5 and 45 minutes; since the data is synthetic, this pattern may come from how the data was generated.

**Figure 1. Actual range and permutation limit, by grouping**

![gambar 1](images/gambar-1.png)

*Blue bars are the actual range, grey bars the limit only 5% of permutations exceed. Only for clinicians does the blue bar pass the limit, and that gap comes from one unit (Figure 2).*

**Figure 2. Average waiting time of 37 branch and department units by number of visits**

![gambar 2](images/gambar-2.png)

*Each dot is one unit. The gap between the two grey lines widens as visits get fewer, because an average of few visits shifts more easily by chance. Look at the pink dot: the Bekasi General Practice Unit, the only unit outside the limits.*

**Figure 3. Recorded visits per branch-day across eight branches**

![gambar 3](images/gambar-3.png)

*Each bar counts branch-days, one branch on one date. Of 676 recorded branch-days, 611 contain only one visit. Log completeness should be verified before using these records to assess daily service load.*

## Answer

No branch differs meaningfully, so the branch ranking is not used to place doctors. One unit, the Bekasi General Practice Unit, shows a shorter waiting time than the rest. This signal needs validating before it is used as an example, because its cause is unknown and it rests on 38 visits from two clinicians.

## Recommendation

Don't use branch rankings to allocate staff, and don't judge waiting time per individual. The visit-to-visit variation (standard deviation 11.5 minutes) means an average of few visits is not enough to assess a clinician's performance fairly. Validate how the Bekasi General Practice Unit works: scheduling, queueing, registration, and how WaitTime is recorded. Ask the data team whether the log holds every visit. If it does, record visit time, doctors on duty per session, and how WaitTime is measured for three months; at about 50 visits a month, one month is too few. If it is a sample, pull the full data from the source system. Also trace the ten visits whose consultation ran but whose revenue was recorded as zero (about Rp 1.6 million if they really went unpaid).

## Limits

The cause of the Bekasi General Practice Unit signal is unknown, and the unit effect cannot yet be separated from the effects of its two clinicians. The data is synthetic: waiting times are close to a uniform distribution between 5 and 45 minutes, so operational results need rechecking with system data. A non-significant result means the evidence is not enough yet; it does not prove there is no relationship. The 24.7-minute average can't be judged reasonable or not without an outside benchmark. This analysis deliberately doesn't rank individuals. The data allows it, but the explanation that can't be tested yet, scheduling, sits in columns that were never collected.

## Trace

| Conclusion | Robustness | What would overturn it |
|---|---|---|
| Branch rankings are not fit for use | Robust | New data where fewer than 5% of permutations reach the branch gap; now 31.8% |
| The clinician gap comes from the Bekasi General Practice Unit | Robust | More than 5% of permutations across 37 units produce a unit that far off; now 0.13% |
| No clinician stands out alone | Robust | Fewer than 5% of permutations across 39 clinicians reach the largest deviation; now 8.2% |
| Consultation length doesn't explain the Bekasi gap | Moderate | The unit gap disappears once consultation length is controlled; now it stays at 7.3 minutes (p = 0.0002) |
| The log holds every visit | Unknown | The data team says the log is a sample; now an average of 1.6 visits per day across eight branches |
| Cause of the Bekasi General Practice Unit signal | Unknown | Needs visit time and staff per session; neither is recorded |

Available artifacts: a seven-sheet workbook with every formula visible. Its cleaning log holds four rules in order, three checks that came back zero, and an overlap check. A formula-based permutation test (50 runs per grouping, re-runnable) sits under the clinician table, with the range table at four thresholds. The tests across 37 units and 39 clinicians were run with a script (5,000 permutations, repeated at 20,000) and recorded in the Uji Keputusan tab. Everything can be shared on request, with individual names and locations masked.
