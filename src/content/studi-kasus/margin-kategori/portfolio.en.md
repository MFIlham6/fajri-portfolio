**Combined margin rose 4.84 points while all seven category margins fell: designing an Overview page that holds both**

A marketplace was about to pay out a Rp 34 billion incentive and raise seller service fees on the basis of a combined gross margin that rose from 15.58% to 20.43%. That figure is calculated correctly. Split by category, the margins of all seven categories behind it fell. I built a dashboard that shows both facts on one Overview page and breaks down where the rise comes from.

Mochamad Fajri Ilham Nurdin, November 2026, revised December 2026. The meeting date in the memo, 6 July 2026, follows the case scenario. The data is synthetic; the company name is fictional. Data files, calculation script, dashboard, memo, and validation notes: project folder on Google Drive.

## Context

**The company.** TokoRame sells in seven categories. Over 24 months (July 2024 to June 2026) its monthly GMV rose from Rp 102.8 billion to Rp 230.9 billion, +124.7%, and all seven categories grew in rupiah. Their speeds are very unequal: Beauty +796.7%, Health +673.8%, Electronics +16.4%.

**The decisions at stake.** Two proposals rest on the rise in combined margin: a Rp 34 billion incentive for the pricing team, and a seller service fee increase across all seven categories. The Finance Director asked for a per-category breakdown before either goes ahead.

**Why it's hard.** The data is clean and no figure is wrong. The combined margin really did rise +4.84 points, and the margins of all seven categories really did fall, by −1.13 to −3.00 points. The direction of the combined figure is the opposite of the direction of all its parts, and no single standard chart carries both: a big-number card throws away the parts, absolute stacked bars don't hold margin, 100% stacked bars make Electronics look like it collapsed, and indexed lines throw away size.

**Figure 1. The figure the directors see**

![gambar 1](images/gambar-1.png)

*Combined gross margin per month, July 2024 to June 2026, the first panel of the Overview page in the Power BI dashboard. Note the line rising until late 2025 and then flattening.*

**Data and its limits.** 168 rows, seven categories × 24 months, holding GMV and gross profit. There is no margin column, so how to derive it is a decision. There are no operating costs, prices, promotions, competitor data, or policy notes, so this work can show where the rise comes from and can't explain why the mix shifted. **My role:** metric definition, choice of forms, the breakdown, checks, and a one-page memo.

## Framework and approach

Five presentation decisions can reverse the sign of the conclusion without changing a single figure. Each has a default setting that feels neutral, so I decided each one and wrote it on the screen.

| Decision | Chosen | Rejected alternative | Reason |
|---|---|---|---|
| Margin definition | SUM(profit)/SUM(GMV), written on screen | AVG(profit/GMV), the default in many BI tools: −1.98 points | The directors' question is about every rupiah; only a weighted margin can be multiplied into gross profit |
| Height and weight | Margin change bars on Overview, then share and GMV as paired bars on Categories | Bubble scatter in the first draft: margin change and ending margin, area as GMV | Bubble areas are hard to compare, and the Electronics label overlapped Phones & Accessories; bars give values that can be read directly |
| Window | 24 months, written in the title, with a curve across every window length | Last 12 months as the default filter: −0.25 points | The sign flips at 13 months; a window hidden in a filter hides that there is a choice |
| Grouping | Seven categories | Two super-categories: Lifestyle +1.96, Technology −1.42 | Merging means reweighting; Lifestyle rises even though all four of its members fall, and decisions are made per category |
| Small-multiple axes | One scale for all seven panels, in points from each category's midpoint | One 6% to 37% margin axis, or automatic axes | Equal slopes mean equal changes. A 6% to 37% axis flattens the declines; automatic axes make −1.13 and −3.00 points look equally steep |

**Checks that changed the design.** The first test of every version is arithmetic: the mix effect +7.02, the rate effect −1.84, and the interaction −0.34 must add up to +4.84. With w as GMV share and m as category margin, mix effect = sum of (final w − initial w) × initial m, rate effect = sum of initial w × (final m − initial m), and interaction = sum of (final w − initial w) × (final m − initial m). That test produced a finding, the negative sign of the interaction, and because of it the breakdown panel shows all three terms. The second test repeats the breakdown for every window length. The result: in every window of 4 to 24 months all seven categories fall and the rate effect is negative, while the mix effect shrinks from +7.02 to about zero. A 3-month window compares a period with itself, so it is zero and isn't tested. The 4 and 5-month windows still share months; the two periods only separate fully from 6 months on. Many windows share months, so the curve is read as a sensitivity check and is not used to claim statistical significance. A three-month average is used as a fixed comparison to smooth monthly swings and because the incentive figure was calculated that way; its length was not chosen from the result. The third test splits the mix effect by category; Electronics' sign flips (−1.94 or +1.24 points) depending on the reference. The Shapley method, which splits the interaction evenly, does the same (−1.78 or +1.90 points), so that detail wasn't installed.

**Figure 2. Window curve: total change and its two effects for every window length**

![gambar 2](images/gambar-2.png)

*Margin change by the distance between the two periods compared, 3 to 24 months. Note the margin effect line (Rate effect, red) below zero from the 4-month window on, and the total change line that only crosses zero at a distance of 13 months.*

**Figure 3. Sales share alongside GMV in rupiah**

![gambar 3](images/gambar-3.png)

*The Categories page: share of sales value per category (left) and monthly GMV in Rp billion (right), July to September 2024 against April to June 2026. Note Electronics: its share fell from 42.4% to 22.0% while its rupiah rose.*

## Findings and recommendations

1. **All seven category margins fell.** The last three months against the first three: Beauty −3.00, Health −2.39, Fashion −2.12, Home −1.99, Electronics −1.63, Phones & Accessories −1.62, Automotive −1.13 points. Changes come from unrounded values, so they can differ by 0.01 points from the figures shown (20.43 minus 15.58 is 4.85, the full value is 4.84). These figures don't judge anyone's performance: a margin can be lowered on purpose to gain volume.
2. **Combined margin rose as the mix shifted.** The +4.84-point rise is made up of a +7.02-point mix effect, a −1.84-point rate effect, and a −0.34-point interaction. The mix effect is the only positive part and is larger than the net rise; the other two reduce it. The size of each part depends on the decomposition convention: a Shapley split, which shares the interaction equally, gives mix +6.85 and rate −2.01 points, in the same direction. The decomposition shows the arithmetic source of the rise; it does not prove who shifted the mix. The interaction is negative because weight flowed to the categories whose margins fell deepest: Beauty grew fastest and its margin fell the most.
3. **The contribution of the mix shift has flattened.** Combined margin peaked in November 2025 (21.17%) and flattened after, Beauty's share stopped at about 26%, and the mix effect over the last 6 months is almost zero. The rate effect stays negative in every window of 4 to 24 months. This data can't tell whether the mix will shift again.
4. **A falling share doesn't mean a shrinking category.** Electronics' share fell from 42.4% to 22.0%, while its monthly GMV rose 16.4% and it is still the second largest. The service fee proposal applies to all seven categories, including this large category that is still growing.

**Figure 4. Margin change in each category**

![gambar 4](images/gambar-4.png)

*Margin change in each category in points, July to September 2024 against April to June 2026. Note that all seven bars are on the negative side.*

**Figure 5. Breaking down +4.84 points**

![gambar 5](images/gambar-5.png)

*Mix effect +7.02, rate effect −1.84, and interaction −0.34 points. The axis starts at 10%, so read the differences. Note the Mix bar is taller than the total rise.*

**Recommendation.** Separate the two decisions that are attached to one figure. The incentive is postponed one meeting to check the KPI its rules use. It can be paid on mix if two conditions hold: the rules do measure mix, and mix is the pricing team's responsibility. The size of the service fee isn't set until its effect is evaluated per category: contribution margin after variable costs, seller response, competition, and transaction volume. Before the incentive is paid, the pricing team's part has to be separated from changes in demand, seller numbers, and campaigns outside its control. As a counterfactual comparison: if each category's margin had held and only the mix had shifted, today's combined margin would be about 22.60%, with gross profit about Rp 5,030 million a month (about Rp 60.4 billion a year) above the recorded figure. That is a gap against a what-if. It doesn't forecast profit that can be captured, because keeping the original margins might require higher prices and cost volume.

**Limits.** The data only holds GMV and gross profit. Explaining why category margins are thinning needs prices, promotions, and margin targets per category, which aren't in this file. The decline may well be deliberate; if so, the combined rise still doesn't come from category performance. There is no claim about net profit because operating costs aren't available.

## Evidence layer

**Figure 6. The Overview page of the Power BI dashboard**

![gambar 6](images/gambar-6.png)

**Reading order.** The sign on the left holds the page's conclusion and the navigation. The two jars below it hold 100 balls each, one ball per 1% of sales: Beauty (dark blue) goes from 7 balls to 26. Four white cards answer in order: did combined margin rise, did any category improve, where did the rise come from, and how far is it from the what-if. The price tag at the bottom separates what is decided now, what waits, and what could change the proposal. The Categories page shows that no category is an exception, and the Window & Checks page tests the window length and the averaging method.

| Check | Result | What was observed and fixed |
|---|---|---|
| 20 reference figures recalculated | Pass | 20 of 20 match |
| Breakdown closes | Pass | +7.02 −1.84 −0.34 = +4.84, also visible in the waterfall chart |
| GMV number labels (first draft) | Fail, fixed | The three-month average (102.8) had been attached to the July 2024 bar, whose value is 96.1 |
| Grayscale render (first draft) | Fail, fixed | Electronics and Phones & Accessories became two almost identical grays in the share chart |
| Splitting the mix effect by category | Fail, dropped | Electronics' sign flips depending on the reference |
| Bubbles proportional to area (first draft) | Pass | Radius 5.17 to 1, square root of the GMV ratio 5.16. The Power BI version uses bars |

**Handover.** Three things must not be changed without changing the panel title: the window (24 months to 12 months turns +4.84 into −0.25 points), the grouping (seven categories to two super-categories flips Lifestyle's sign), and the margin definition (AVG gives −1.98 points). Every quarter, check whether the November 2025 peak is still the peak and repeat the breakdown over a window of the same length.

Broke down a +4.84-point rise in combined margin into a +7.02 mix effect, a −1.84 rate effect, and a −0.34 interaction, tested that all seven category margins still fall in every window of 4 to 24 months, then proposed separating the Rp 34 billion incentive decision from the service fee increase and postponing it one meeting.
