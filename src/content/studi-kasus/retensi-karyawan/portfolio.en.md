**The Retention Budget Will Be Split Between Two Departments, Yet Resignation Rates Across All Seven Differ by Only 7.3 Points**

Employee retention analysis, mid-sized technology company, Spreadsheet, 1,980 clean employees from 2,010 raw rows, time spent: 24 hours

Mochamad Fajri Ilham Nurdin, completed October 2026, revised December 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a simulated dataset that mimics the staffing patterns of a technology company. It is not real company data, and it is not presented as work experience at any company.*

## Summary

A mid-sized technology company's retention budget only covers two departments. Data on 1,980 employees shows that the differences in resignation rate between departments aren't strong enough to be a basis for priority. Two other characteristics, working hours and satisfaction, separate resignation rates far more sharply: their ranges are 56.1 and 69.0 points, against 7.3 points between departments. The proposal is a cross-department pilot program, with 158 active long-hours employees as the candidate targets.

## Why this report exists

Next quarter's retention budget only covers two departments, and the CEO will decide the split at the quarterly review meeting. The budget has to be allocated even if the basis for choosing isn't certain to be strong. Following the ranking, the order could flip if just 22 people had a different status, and two departments would carry a "problem" label without a solid basis.

## Data

HR system export: 2,010 rows, ten columns, seven departments, a snapshot as of 1 April 2026. After cleaning, 1,980 employees remain: 352 resigned and 1,628 still active. There is no resignation date, resignation reason, or direct-manager data, and the promotion date column is unusable because 240 of its dates fall after the reference date.

## What was done

The analysis started by calculating each department's resignation rate as originally requested, then testing the differences with chi-square. Because the evidence wasn't strong enough, the analysis went on to compare five ways of grouping employees: department, salary, performance, working hours, and satisfaction. The two strongest were then crossed, and each department's workload was checked to make sure the pattern didn't come from one department alone.

Two data decisions also affect the result. Rows with an empty promotion date were kept, because empty is assumed to mean never promoted, and dropping them would remove 32.0% of employees. Working hours were also checked against a sensible limit: checks for empty cells and negative values let through five employees recorded as working 26 to 29 hours a day.

**Figure 1. Range of resignation rates across five ways of grouping employees.**

![gambar 1](images/gambar-1.png)

*Range of resignation rates across five ways of grouping 1,980 clean employees. Note that the three gray bars are much shorter than the two blue bars.*

**Figure 2. Resignation rate by daily working-hours group.**

![gambar 2](images/gambar-2.png)

*Resignation rate in five groups of working hours per day, from 1,980 clean employees. Note the first bar at zero height, and the bar height rising in each following group.*

**Figure 3. Resignation rate by working hours and satisfaction combined.**

![gambar 3](images/gambar-3.png)

*Resignation rate for six combinations of working hours and satisfaction, from 1,980 clean employees. Note that in every row the orange bar (satisfaction below 3.0) is longer than the gray bar, and the short-hours row has no orange bar because there are no such employees.*

## Findings

1. Resignation rates across the seven departments range from 14.2% to 21.5%, and the chi-square test found no sufficient evidence that the rates differ (p = 0.30). If 22 of the 62 HR employees who resigned had stayed, HR would move from the top rank to the bottom.
2. The range of resignation rates is 56.1 percentage points by working hours and 69.0 points by satisfaction. Of the 263 employees working under eight hours, not one resigned.
3. The two strongest factors move together but don't replace each other: among employees working 11 hours or more, satisfaction below 3.0 goes with a historical resignation rate 48.1 points higher (68.1% versus 20.0%).
4. Performance and salary barely separate resignation rates, so both are less useful for choosing targets. Employees with a performance score above 4.0 resigned at 17.2%, close to the overall rate of 17.8%. The lowest and highest salary groups resigned at 19.0% and 18.0%.

## Proposed decision

The original request split the budget between two departments by ranking. This analysis proposes choosing by working hours. The group working 11 hours or more holds 18.2% of employees, accounts for 57.4% of all resignations, and is present in every department (16.1% to 20.7% of each).

Of the 360 people in that group, 202 have already resigned. The candidate targets are the 158 who are still active, fewer than the 472 active employees in HR and Marketing who would be reached if the budget followed the ranking. The program cost per person isn't in the data, so whether the budget is enough still needs to be calculated.

Before participants are chosen, the working hours and satisfaction of active employees are measured again over the same period, and the working-hours input gets a limit. The figures 158 and 86 come from data as of 1 April 2026, so they may change after that measurement. The program then starts as a three-month pilot with the 86 active employees who work 11 or more hours a day and score below 3.0 on satisfaction, split at random into 43 participants and 43 in a comparison group, with department as the stratum. Participants get workload rebalancing: their task allocation is reviewed, the sources of excess hours are identified, and work is redistributed where feasible. Both groups go through the same baseline assessment, including a stay interview, with no special follow-up for either group. The main measure is the change in working hours and satisfaction, resignation is a supporting measure, and team workload is a safeguard so that work isn't simply moved to teammates. The 11-hour threshold is a monitoring indicator, not a working-hours target. This design is the analyst's proposal; its result decides whether the program is extended to active employees who meet the criteria in the latest measurement.

## Limits

All the data is a snapshot of one point in time with no order of events, so no valid cause-and-effect conclusion can be drawn, only associations. A third, unrecorded factor could explain the same figures. The resignation rate here is a recorded figure and doesn't predict which active employees will leave. The file also doesn't say when the working hours and satisfaction of resigned employees were recorded, so the two may not describe their situation before they left. There are no exit interviews, no direct-manager data, and no job-level distinction, and the promotion date column cannot be used.

## Trace

A ten-tab workbook (nine analysis tabs and one Dashboard) with every formula visible, a cleaning log that also records the decisions to keep data, a comparison table of the five groupings, and a decision log with the assumptions and the impact of each cleaning decision.
