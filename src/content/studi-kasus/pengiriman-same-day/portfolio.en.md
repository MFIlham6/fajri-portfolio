**A Proposal for 12 Vans Worth Rp 2.1 Billion Was Nearly Approved, Yet the Extra Time Appears Before the Vehicles Leave**

Diagnosis of a same-day delivery decline, logistics operator with eight hubs, Power BI dashboard, 72,000 orders from 1 May to 29 June 2026

Mochamad Fajri Ilham Nurdin, completed November 2026, mfajriilhamn@gmail.com

Data note: the figures below come from a simulated dataset that mimics same-day delivery operations. It is not real company data and is not presented as work experience at any company.

## Summary

After the same-day cut-off moved by two hours, on-time across all orders at a delivery operator fell from 94.2% to 82.6%. For same-day orders alone it fell from 91.9% to 75.9%. The Director of Operations proposed leasing 12 vans worth Rp 2.1 billion a year. The on-time figure is correct, but it points to no hub, hour, or process stage. Once broken down, 78.2% of the extra time appears in the dispatch queue, while last mile, the stage where vans work, accounts for only 3.8%. The van proposal is on hold for two weeks until a test in Jakarta and Bandung reports back.

## Why this report exists

On 17 June 2026, the same-day cut-off was moved back from 14:00 to 16:00 to give customers a longer shopping window. Thirteen days later, the capital approval meeting opened with one card: 82.6% on time. From that figure, "late orders mean too few vehicles" is a reasonable guess, and the Rp 2.1 billion a year decision would be made the next morning with or without an analysis. The Head of Fulfillment needed a dashboard whose argument lands in 30 seconds, and whose details can be defended line by line when questioned.

## Data

Three files at different levels of detail: 72,000 order rows with the duration of each process stage (pick, pack, dispatch, transit, last mile), 480 hub-day summary rows, and 1,920 hub-day-time-band summary rows. All three match each other down to the cell. There are no duplicate orders, blanks, or zero durations. About 28% of orders are next-day service and are never late, so I always call the network figure "all orders" and put the same-day figure beside it.

The dispatch queue is the time an order waits after packing until the vehicle leaves. The data doesn't separate whether the order waits for staff, a dock, or a van, and it has no staff numbers, dock capacity, weather, cancellations, or hourly van utilization.

## What I did

I wrote the dashboard's argument in one sentence before opening the tool, then gave each clause one form: a control chart to prove the shift, two hub panels for load and proportion, a hub-by-order-hour heatmap to find the intersection, and the minute gap per stage for where the lost time sits. Every figure had a written contract (source, level of detail, numerator, denominator, comparison) before it was drawn.

Rejected approaches: two before-and-after bars, because they can't tell a lasting shift from a few bad days; ranking hubs by the number of late orders alone, because that puts the biggest hub on top whatever its state; a combined priority score, because its weights are a business decision no one has approved; and the composition of total duration per stage, because transit (about 110 minutes) would look dominant even though it barely changed.

## Checks that changed the result

Averaging on-time per hub-day gives 84.44%, 1.88 points above the ratio of totals of 82.56%, so every rate was recalculated as a total divided by a total. My draft memo once said vans could help by at most 3.8%. I took that sentence out, because the dispatch queue could be waiting for empty vans.

I also tested the control limits. Day-to-day variance in on-time is about 3 times what the formula assumes. Two lower limits that follow that spread, 91.5% (Laney P') and 90.7% (observed standard deviation), give the same result: all thirteen days sit below them, because the best day is 85.2%.

I replaced the success criteria for the test. The first draft asked the test group to return to 92.2%, a figure that belongs to the whole network, and accepted a 50% cut in excess dispatch minutes. A simulation on the test group's orders showed the two contradict each other: a 50% cut only brings on-time to about 57%, and even a full dispatch recovery only to about 90%, because other stages slowed too. The main measure is now the gap between days with and days without extra staff.

**Figure 1. All thirteen days after 17 June sit below the baseline's normal range**

![gambar 1](images/gambar-1.png)

*Daily on-time rate, all orders, 1 May to 29 June 2026. The dashed lines are the normal range before 17 June, not an SLA target. Note the blue line after 17 June, which stays below the lower limit throughout.*

**Figure 2. Jakarta carries the largest load, Bandung has the highest late rate**

![gambar 2](images/gambar-2.png)

*Left: number of late orders per hub after 17 June. Right: late rate per hub, hubs in the same order. Note Jakarta on the left and Bandung on the right.*

**Figure 3. Lateness piles up on orders placed 15:00 to 17:59 at two hubs**

![gambar 3](images/gambar-3.png)

*Percentage of all orders late after 17 June by hub and order time band, at least 169 orders per cell. Brighter means higher. Note the 15:00 to 17:59 column in the Jakarta and Bandung rows.*

**Figure 4. The dispatch queue carries 78.2% of the extra minutes, last mile 3.8%**

![gambar 4](images/gambar-4.png)

*Extra minutes per order above standard time, after subtracting the state before 17 June, by process stage. Note the Dispatch bar compared with Last mile.*

**Figure 5. Average van utilization is below 70% at every hub**

![gambar 5](images/gambar-5.png)

*Daily average per hub after 17 June. This chart checks the van proposal and doesn't show peaks by hour or route. Note the distance from the highest bar to 100%, which means every van in use.*

## Findings

1. On-time across all orders fell 11.6 points, from 94.2% to 82.6% (12,880 of 15,600 orders). All thirteen days after the change sit below the lower limit of 92.2%.
2. Jakarta carries 945 late orders (24.2% of 3,900), Bandung has the highest late rate at 26.8% (523 of 1,950). Measured against each hub's own habit before 17 June, these two hubs carry 64.1% of the network's extra lateness.
3. At those two hubs, orders placed 15:00 to 17:59 were late 59.9% of the time (Bandung, 397 of 663) and 49.5% (Jakarta, 656 of 1,326), while both hubs' morning orders were 7.0% to 8.5%. Combined, 1,053 of those 1,989 afternoon orders were late (52.9%). Every late one was a same-day order, so among the 1,429 same-day orders the late rate is 73.7%, or 26.3% on time.
4. The extra time is 5.93 minutes per order, and 4.63 minutes of it (78.2%) appears in the dispatch queue. Measured on raw duration without standard times, dispatch is still the largest at 63.8%. Last mile contributes 0.23 minutes (3.8%), and average van utilization is 65.1%, 58.9% to 69.9% by hub.
5. The share of orders placed 15:00 to 17:59 stays at 34% in both periods. What changed is how long same-day orders in that window wait at dispatch: 31.0 minutes on average before 17 June and 54.1 minutes after.

## What changed in the decision

Before the analysis, the meeting would have decided how many vans to add. After it, the question becomes at which stage time is added and whether that stage's capacity is what's short. The recommendation: hold the 12-van contract for two weeks and test extra dispatch staff from 15:00 to 18:00 in Jakarta and Bandung. Of the 14 test days, a draw picks the 7 that get extra staff, with each weekday appearing once in each group. The unit being compared is the day, so the test has 14 observations however many orders it covers. Vans, docks, and the cut-off stay as they are.

On-time for same-day orders placed 15:00 to 17:59 at those two hubs was 93.0% before 17 June and 26.3% after (376 of 1,429 orders), while dispatch time rose from 31 to 72 minutes. Extra staff counts as helping if on-time on its days is at least 9 points above the days without it and dispatch time is shorter. It counts as recovered if on-time also reaches 87%, which is the expected full recovery of 90% minus the random range over 7 days. That figure was chosen after seeing the historical data and is locked before the test starts. If the gap is under 9 points, the test says nothing yet about staff or vans. That is why orders waiting, staff on duty, and vans available are logged by the hour during the test. Results are reported day by day, with the on-time gap in points and the dispatch time gap in minutes, and treated as early evidence from two weeks at two hubs.

**Figure 6. The Overview page of the Power BI dashboard**

![gambar 6](images/gambar-6.png)

The dashboard has three pages: Overview, Hubs, and Hours & Stages. The Overview page holds the whole argument, from the shift to the decision. Note the Decision panel in the bottom row, which states the action and how success is measured.

## Limits

This analysis is observational. The cut-off change coincides with the decline and hasn't been proven to be the only cause, because staffing, dock capacity, and order mix haven't been separated. The 65.1% utilization is a daily average and could hide peaks by route or by hour. Cancellations aren't recorded and have to be logged from the first day of the test. Rp 2.1 billion is the value of the contract on hold, not a saving.

## Trace

The calculation script that reads all three raw files and produces every figure above; a design decision log with one row per element, metric contracts, and rejected forms; a validation log with five audits, including eight checks that failed and were fixed and retested; a one-page decision memo; and the Power BI dashboard. All are in the project folder.
