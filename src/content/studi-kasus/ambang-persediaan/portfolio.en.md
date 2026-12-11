**The Reorder Point Leaves a Two-Day Buffer, Yet the List Is Built Once a Week**

Inventory analysis, three-warehouse distribution network, Spreadsheet, 361 clean SKUs from 401 raw rows, time spent: 24 hours

Mochamad Fajri Ilham Nurdin, completed October 2026, revised December 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a simulated dataset that mimics the inventory patterns of a distribution network. It is not real company data, and it is not presented as work experience at any company.*

## Summary

A distribution network builds its weekly orders from a list produced by its inventory system. After three products sat empty on the shelf for almost a week without ever appearing on the list, the reorder points were recalculated from their inputs. The system formula turned out to leave only two days of sales as a buffer above the lead time, while the list is checked once a week, so an item that slips past one list can run out before the next. The case of those three products could not be checked because they are not identified in the file. This work produces actions for two owners: 84 items that must be handled that week in three groups, including 15 items with negative stock and one item with an empty price that had been dropped during cleaning, and one formula that needs replacing in the system.

## Why this report exists

The weekly order list decides which items get ordered, and an empty shelf means unserved sales as well as complaints from stores. The warehouse head asked for a list of items running low before the procurement meeting, assuming it was enough to filter the existing reorder-point column. What made the earlier incident confusing: the three empty products never appeared on the list with any warning.

## Data

An inventory system export for a single date: about four hundred rows, fifteen columns, three warehouses, five product categories. 361 rows remain after forty were dropped for duplicates, negative stock, empty or zero prices, and empty lead times. Those rules were written to value inventory, so for the reorder decision the 32 dropped items were reassessed. There is no holding cost, stockout history, in-transit orders, supplier reliability record, or system change history, and daily sales are already averages, so their spread is unknown.

## What was done

The data columns were first split into observed values and the system's calculated results. Calculated columns such as ReorderPoint were recalculated from their inputs in helper columns, while the original values were kept so the two could be compared. Once every row turned out to deviate in the same direction, the relationships between columns were traced to find the formula the system uses. The impact was then counted in items and split by urgency, and every reorder rule was tested against the seven-day gap between lists. Some approaches were deliberately not used: treating the data as correct because three cross-column consistency rules passed, since consistency only proves every number came from the same rule; reporting the average ratio of 1.376 as the system multiplier, since no item uses that number; and using the warehouse ranking as the explanation, since the formula is the same in all three warehouses. Negative-stock items were not dropped from the procurement decision either, because a negative balance does not represent the physical stock on hand; the cause is not yet known, so the balance needs a physical check and reconciliation. Swapping "+ 2" for "× 2" alone was also rejected, because with a weekly list 32 short-lead-time items would still be at risk of running out.

**Figure 1. No item's reorder point meets the benchmark formula.**

![gambar 1](images/gambar-1.png)

*Distribution of the gap between the reorder point by the benchmark formula and the reorder point recorded in the system, for 361 clean SKUs. Note that every bar falls in a "short by" group, and the "equal or above" group is zero. The two formulas only match at a 2-day lead time, and the data has no 2-day lead times.*

**Figure 2. The shortfall grows as the lead time gets longer.**

![gambar 2](images/gambar-2.png)

*How far the recorded reorder point sits below the benchmark formula, as a percentage of the benchmark formula, for each lead time, 361 clean SKUs. Note the bars rising from 16.7% at 3 days to 40.0% at 10 days.*

**Figure 3. Two groups of items that need different actions.**

![gambar 3](images/gambar-3.png)

*Number of SKUs on the order list under two rules, plus the critical group counted separately, from 361 clean SKUs. Note the dark gray bar at the bottom: the critical group is counted with a different rule and is not part of the gap of 75.*

## Findings

1. Three cross-column consistency rules are followed without a single violation, so every routine check reports clean data.
2. Recalculated with the benchmark formula (demand during the lead time plus safety stock from the system's own column), the reorder point is lower on 361 of 361 items, short by 24.9 units on average. The 361 of 361 follows from the mathematical relationship between the two formulas, because every lead time in the data is above 2 days; the main finding is the formula the system uses.
3. The formula the system uses can be traced and holds on every row: reorder point = daily sales × (lead time + 2), while the benchmark formula equals daily sales × (lead time × 2). The reorder-point gap rises from 16.7% at a 3-day lead time to 40.0% at 10 days. The share of missed items rises too: 26.2% at lead times of 7 days or more, 15.1% at 5 days or less, excluding the 6-day group (p = 0.02).
4. That two-day buffer is shorter than the seven days between lists. In a simulation with daily sales held constant, 69 of the 75 items not yet on the list run out before the next week's order arrives. Swapping "+ 2" for "× 2" alone still leaves 32 items with lead times of 3 to 6 days; the rule daily sales × max(2 × lead time, lead time + 7) covers all of them in the same simulation and adds 37 items on top of 193 (230 in total). The + 7 part covers the gap between lists; the × 2 part only applies to lead times above 7 days and adds 5 items compared with + 7 alone. Nominal value at the reorder point rises by Rp 954.7 million, which is not a cash need.
5. As a result, the order list holds 118 items, while the benchmark formula gives 193, so 75 items (20.8%) are not yet on the list. Separately, 68 items (18.8%) already have stock below what's needed during the lead time, and the two groups don't overlap. The value of goods not covered by stock for those 68 items during the lead time comes to at most Rp 66.7 million; this is an upper bound, not a loss. On top of these, 15 items with negative stock (−274 units in total), whose balance needs a physical check and reconciliation before procurement, and one item with an empty price whose stock is already critical; both were dropped during cleaning.

## What changed in the decision

Before the analysis, the team would have ordered from the 118-item list as usual, and the next stockout would have come without warning. After it, the output becomes two jobs with different owners: 68 critical items and one empty-price item that need expedited delivery or stock transfers, plus 15 negative-stock items to check physically and reconcile first, all that same week, handled by procurement; and one formula replaced in the system, in stages starting with lead times of 3 to 5 days (Rp 399.2 million on 159 items) with the MaxStock formula reviewed at the same time, handled by the inventory system owner. Splitting by warehouse also changes the shape of the action: the share of items missed because of the formula is similar across the three warehouses (18.5% to 23.6%, with no evidence of a difference), but the highest share of critical items is in Jakarta (32 of 68), so the urgent work starts there without auditing the formula warehouse by warehouse.

## Limits

The data has no holding-cost rate, so only the added nominal value at the reorder point can be computed, which is also not a cash need; the proposed rule rests on the benchmark formula and the weekly cycle, not on cost optimization. The count of items that run out before the next list comes from a simulation with constant daily sales, so it shows a risk, not a guarantee. The system owner needs to confirm which column is wrong, ReorderPoint or SafetyStock. The Rp 66.7 million figure is an upper bound, because customer behavior isn't recorded. Daily sales are averages and lead times are recorded as fixed numbers, so the number of critical items is an estimate, and whether the buffer is enough for unstable demand can't be judged. The last restock date doesn't match daily sales on 314 of 355 items, and the file has no in-transit orders column. The warehouse test shows association, and the cause of the low stock at the Jakarta warehouse isn't in the data.

## Trace

An eight-sheet workbook with every formula visible, a cleaning log that also records three consistency checks that came back zero, the original reorder-point column next to the recalculated one, two versions of the order list with their differences marked, a replacement formula ready to install, a decision test tab that reassesses the dropped items and tests each reorder rule against the weekly cycle, and the results of seven validation checks.
