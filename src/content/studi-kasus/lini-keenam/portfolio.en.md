**A new production line, or capacity that hasn't been seen yet?**

Capacity analysis for a packaged food factory, five production lines, 24 months of daily data

Mochamad Fajri Ilham Nurdin, completed November 2026, mfajriilhamn@gmail.com

The organization and its data are fictional, worked on as a practice case study.

## Summary

A packaged food manufacturer with five lines nearly bought a sixth line worth Rp 68 billion. I broke down 46,000 hours scheduled for production over 24 months and found that 27.1% of them go to product changeovers and an estimate of unrecorded short stops, two things a new machine doesn't solve automatically. My recommendation: delay by two quarters and run three tests on the existing lines.

## Why this report exists

For a year and a half, orders went unmet, and the operations director proposed a new line from two correct figures: the availability of the five lines is 66.1% to 67.0%, and production fell short in 9 of the 12 busiest months. The finance director asked: how much capacity is really being lost, and where does it go?

## Data

Daily production (3,655 rows, one line per day, 731 days), descriptions of the five lines, monthly orders (44 rows), and 34 products. Not available: the type of disruption, the cost of a third shift, orders per customer, and next year's orders.

## What was done

I checked whether the five lines are measured the same way, broke down the scheduled hours until they added up exactly, and calculated the shortfall on three period bases.

- Rejected: stopping at "how much capacity is short", because it doesn't show what a new machine gives back.
- Rejected: comparing lines by availability, because three lines record stops by hand.
- Rejected: projecting demand, because the busiest months fall within a contract that has already ended.

## Findings

**Figure 1. 27.1% of scheduled hours go to two parts that a new line doesn't solve automatically**

![figure 1](images/figure-1.png)

*Scheduled hours of the five lines in five parts that add up to 46,000 hours, 24 months. Note the two dark blue bars.*

1. The rate of the manually recorded lines is 19.9 points below the sensor lines, and the line of middle age is as slow as the oldest one; the way stops are recorded is the suspected cause, with an estimated 4,021 hours recorded as running that were actually stopped.
2. The nine months of shortfall fall within one large contract that has already ended. The shortfall equals 0.34, 0.18, or 0.04 of a new line, depending on the period basis.
3. The factory is scheduled for 52.4% of the calendar. A third shift gives an upper bound of about 61,524 tons over 24 months, 1.93 times a new line, before labor, maintenance, and night wages are counted.

## What changed in the decision

Before: a new line felt like the only way because the five lines all looked equally full. After: a two-quarter delay with three tests and no new line purchase, with the purchase still open under conditions that can be checked.

## Limits

The recommendation depends on there being no large new contract within two quarters; the new machine's capacity and installation time come from the supplier. If a contract of 855 tons a month comes in before April 2027, the signing goes ahead; if the tests fail, the evaluation is reopened.

## Trace

How to recalculate is in the evidence appendix; the rejected approaches are in the decision log.
