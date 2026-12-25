**Three things rose together, one gets tested first**

Analysis of rising sewing defects on 36 lines of an export garment factory, based on 18 months of daily production records

Mochamad Fajri Ilham Nurdin, December 2026. The organization and its data are fictional, a practice case study.

## Summary

An export garment factory inspected 13.8 million pieces over 18 months. Its defect rate rose from 2.22% in the first eight months to 4.24% in the last three, past the 3.5% threshold in the buyer's contract. The share of new sewers, fabric from a second supplier, and overtime hours all rose at almost the same time. I separated the three, then proposed mentoring new sewers on 14 lines as the first program to test, along with a way to judge the result.

## Why this report exists

Six months before the buyer's audit, the plant manager proposed going back to the old fabric supplier and cutting overtime. The operations director asked: if only one thing is done first, how many defects go away, and where does the figure come from?

## Data

- Daily production, 13,500 rows: one line on one day, with pieces inspected, defects, style, fabric supplier, new sewers, and overtime.
- Not included: training results, costs, working hours per person, and the fabric supplier in the defect-type file.

## What was done

The rate for the last three months was recalculated with one factor returned to its makeup in the first eight months. The fabric gap was compared at the same style and new-sewer share, and the direction of the overtime link was tested across days. The fourteen lines were then compared with the other lines before and after their new sewers increased. Rejected: choosing from a correlation ranking, because all three sit at 0.83 to 0.96 and correlate with each other.

## Findings

**1. The new-sewer share has the strongest link with defects.** Before their new sewers increased, the 14 lines were almost the same as the other lines (a gap of +0.11 points at the same style and fabric). The gap widened to +4.02 points as the share rose, then narrowed as the share fell.

![figure 1](images/figure-1.png)

*New-sewer share and the defect-rate gap of the 14 lines against the 22 other lines, at the same style and fabric. Look at months 1 to 8.*

**2. The fabric gap shrinks once matched.** Second-supplier fabric has a defect rate +1.94 points higher, but only +0.20 points at the same style and new-sewer share.

**3. Overtime rises after defects rise.** The correlation of today's defects with tomorrow's overtime is 0.42; the reverse direction is −0.03.

## Proposed change in the decision

Before: change the fabric supplier and cut overtime. After: mentoring on the 14 lines that produce 58% of defects, in two waves assigned by a paired lottery. The first wave counts as working if its defects fall at least 0.6 points more than the lines still waiting, larger than the usual ups and downs.

## Limits

The data holds no training results, so the benefit of mentoring isn't proven yet. The 3.32% rate is a scenario in which the 14 lines match the mid-share lines, and the 3.5% threshold is only reached if about 81% of the gap closes. 19% of the rise is still unexplained. The period and group boundaries are my choices.

## Trace

Every rate is total defects divided by total pieces inspected from the daily production records; each figure can be recalculated from the calculation file.
