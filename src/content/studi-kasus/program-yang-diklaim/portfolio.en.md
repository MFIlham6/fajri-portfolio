**Participants' arrears fell 52%, how much of it is thanks to the program?**

Reassessing a collections program at a vehicle financing company, 6,000 contracts in 12 branches over 24 months

Mochamad Fajri Ilham Nurdin, December 2026. The organization and its data are fictional, a practice case study.

## Context

A motorcycle and car financing company measures contract health by days in arrears, that is, how many days an installment is paid late. In month 13, five of the 12 branches ran a program for borrowers 30 or more days in arrears: installments were rescheduled and borrowers were accompanied by an officer. A year later the program team reported a 52.0% drop in arrears among participants who completed the program, then proposed expanding it to the other seven branches.

## Question

What was asked: is the 52.0% figure right. The answer is yes. What is needed to decide the expansion: how much of the drop would not have happened without the program.

## Data

- Contracts (6,000 rows), each contract's arrears per month (75,322 rows), and program participants with their costs (298 rows).
- Not included: rupiah collected, why borrowers fell behind, and the skill of each branch's collections team.

## Approach

The reported figure was recalculated first. After that, the 298 participants, including those who dropped out, were compared with 573 contracts that met the same conditions but didn't join the program, after both sets of branches were checked to be similar before the program. Three methods were rejected:

- Judging the program on finishers only, because the 117 participants who dropped out vanish from the count.
- Using the average of the whole portfolio, because its number of contracts and vehicle mix changed.
- Converting days in arrears into rupiah, because no data links the two.

## Findings

**1. Contracts outside the program improved too.** From month 12 to month 24, arrears for all 298 participants fell 47.1% and arrears for the 573 comparison contracts fell 41.9%. The gap is 5.2 percentage points, or 2.2 days per contract. Because participants chose to join and the branches weren't drawn by lottery, this gap can't yet be called the program's impact.

![figure 1](images/figure-1.png)

*Average arrears per month. Groups: 298 participants and 573 comparison contracts, all 30 or more days in arrears in month 12. Look at the direction of both lines after month 12.*

**2. The result depends on the question.** Against branches without the program only, the participants' gap is 2.6 percentage points. When every eligible contract is compared by its branch, whether it joined or not, the gap is −2.1 percentage points. The last method is closest to the expansion decision.

![figure 2](images/figure-2.png)

*Gap in the drop in arrears from month 12 to month 24. Group: 871 eligible contracts. Look at how the gap changes when the comparison is switched.*

## Recommendation

Postpone the expansion and continue the program in the five branches with a cost and receipts report every three months. Record the rupiah and date each installment is received per contract, then offer the program in seven branches by lottery. The next decision uses net additional receipts: the cost is only covered if the addition reaches Rp 642,625 per participant, or Rp 524,663 per contract offered.

## Limits

The comparison group wasn't drawn by lottery, and the program branches were chosen because their collections teams were the largest. The estimate range includes zero. The remaining-principal column holds the schedule, so rupiah received can't be calculated yet. The recommendation changes if a test shows the cost is covered.
