**Facebook's ROAS Lead Comes from Value per Conversion, Not from Cheaper Ads**

Ad spend efficiency analysis, digital marketing agency, three platforms, Spreadsheet, 970 clean campaigns from 1,012 raw rows, time spent: 24 hours

Mochamad Fajri Ilham Nurdin, completed October 2026, revised December 2026, mfajriilhamn@gmail.com

*Data note: the figures below come from a dataset designed to mimic digital ad spending patterns. It is not real company data, and it is not presented as work experience at any company.*

## Context

A digital marketing agency runs e-commerce campaigns on three ad platforms: Facebook, Instagram, and TikTok. The client's marketing manager holds a Rp 200 million budget for the Lebaran campaign and has to decide how to split it within one week, because setting up the campaigns takes two weeks before launch. ROAS (revenue divided by ad spend) is not a profit measure, because product margins and costs outside advertising aren't recorded. This limit applies to every figure below.

## Question

*"From the last year of data, which channel is the most efficient? I want to put the biggest share of the budget there."*

## Approach

Cleaning rules were set in order before anything was calculated, and checks that came back zero were still logged. The question asked, efficiency per platform, was answered first. Then one grouping that was in the data but not in the request, campaign type, was tested. The two were then crossed to make sure no finding was counted twice. Monthly data density was checked before any trend was drawn. Five campaigns dated after the 1 April 2026 data position were taken out of the population, because an analysis as of that date may only use data that already existed.

Five approaches were rejected. First, efficiency as the per-campaign average. It looks fair, but it weights small and large campaigns equally, while the decision is about where the next rupiah goes. Second, splitting the budget in straight proportion to efficiency, which assumes efficiency holds at any spend level. Third, smoothing the trend chart to damp the spike, because the spike comes from five misdated rows and smoothing only spreads that error into neighbouring months. Fourth, measuring how sharply a grouping separates results by the highest-to-lowest ratio, because a ratio from five groups is almost always wider than one from three; the measure used is the share of ROAS variation explained (eta squared on log ROAS per campaign). Fifth, searching for one optimal budget split, because the data has no spend-response curve; a conservative scenario that passes three written conditions is used instead.

## Findings

1. Over the last year as requested (April 2025 to March 2026), platforms differ in efficiency by 2.3 times: Rp 3.60 on Facebook versus Rp 1.55 on Instagram per rupiah spent. Those two platforms received almost the same share of spend (31.8% and 32.1%). TikTok actually took the largest share (36.1%). Over the 15 months of data the order is the same: 3.67, 2.57, 1.54.
2. Split apart, almost all of that gap comes from value per conversion. Facebook's cost per conversion equals TikTok's (Rp 32,102 vs Rp 32,093) and Instagram's is only 13% higher, but revenue per conversion is Rp 117,864, Rp 82,613, and Rp 55,937. The pattern repeats within each campaign type. The data doesn't say whether the cause is different products per platform or the way revenue was recorded.
3. Grouped by campaign type, the gap is 4.0 times: Retargeting Rp 4.51, Brand Awareness Rp 1.12. Campaign type explains 44% of the ROAS variation between campaigns, platform only 17%; the last year alone gives 45% and 18% (a measure of variation in the data, not proof of cause), and this grouping comes from a column the request didn't mention.
4. Crossed, Facebook's lead holds in four of five campaign types, so it isn't an effect of the campaign-type mix. One exception is reported: in Traffic, TikTok leads narrowly (1.84 vs 1.66). On Instagram, two campaign types return less than Rp 1 per rupiah.
5. In Ramadan 2026, the period most like the Lebaran campaign, TikTok and Instagram were almost equal (2.44 vs 2.26; TikTok above Instagram in 65% of campaign-level bootstrap resamples, a description of the historical data and not a forecast), while Facebook stayed ahead (3.72). Instagram is also improving: Q1 2026 had a ROAS of 1.88, the highest in five quarters.
6. Five campaigns are dated May to November 2026, after the 1 April 2026 data position, even though their results are recorded. They were taken out of the 970 analysed campaigns and sent to the recording team; with or without them, ROAS per platform moves by at most 0.02. If they were drawn, the trend would seem to run on to November with one month at a ROAS of 12.00. So the trend is limited to January 2025 to March 2026.

**Figure 1. Facebook and Instagram receive the same share of spend.**

![gambar 1](images/gambar-1.png)

*Share of spend and share of revenue for the three platforms, from 970 clean campaigns (15 months). Compare the gray and blue bars in one row: Facebook and Instagram got 31.4% and 31.5% of spend, but 44.4% and 18.8% of revenue.*

**Figure 2. Facebook leads in four of five campaign types; the exception is marked.**

![gambar 2](images/gambar-2.png)

*Efficiency of the fifteen combinations of campaign type and platform, with their campaign counts. Read across: within one row the type is the same, so the remaining difference comes purely from the platform. Note the Traffic row, the only row where Facebook's blue bar is not the longest.*

**Figure 3. Dense data for 15 months, then five campaigns dated after the data position.**

![gambar 3](images/gambar-3.png)

*Number of campaigns recorded per month, January 2025 to November 2026. See the orange bars to the right of March 2026: five campaigns, one per month, all dated after the 1 April 2026 data position.*

## Recommendation

Shift budget share toward Facebook and reduce Instagram without stopping it: Facebook Rp 80 million, TikTok Rp 70 million, Instagram Rp 50 million. This is a conservative scenario, not the result of an optimisation, because the data has no spend-response curve. The split passes three conditions: a shift of at most 10 points from the last year's shares, because historical ROAS is an average and not the return on extra rupiah, so the change is kept small enough to correct; each platform within the monthly spend it has already run if the campaign lasts a month, because there is no data outside that range (Facebook sits right at its upper limit, Rp 80.6 million); and a deeper cut for Instagram than for TikTok, because its ROAS is lower. The third condition was written during the review, after 80 : 70 : 50 existed, so the scenario table in the workbook tests whether the proposal holds up. Of the remaining 60%, Instagram at 22% to 28% meets all three, and 25% is the midpoint; 40 : 40 : 20 and 40 : 30 : 30 fail. TikTok and Instagram are monitored from the first week because they were almost equal in Ramadan 2026. Within each platform, put Conversion first, and Retargeting while its audience is large enough; pause Engagement on Instagram until it is judged against its engagement KPIs, since Engagement campaigns don't aim at direct sales; and move Instagram Brand Awareness to TikTok if the goal is reach (8% lower CPM). The recording team is asked to explain where the Revenue column comes from and which products were advertised per platform, check the fifteen campaigns with revenue but no cost, and check the dates of the five campaigns recorded after 1 April 2026.

## Limits

The data only compares revenue with ad spend; product margins weren't recorded, so this isn't a profit measure. Per campaign there is no strong monotonic link between spend and ROAS yet (rank correlation −0.03 to 0.08), but that doesn't prove ROAS holds as spend rises; by month there is no significant monotonic link on any platform either. TikTok (−0.49) and Facebook (−0.27) point negative, but with 15 monthly points this is treated as a monitoring signal, not a basis for predicting the effect of extra budget. There is no data above Rp 80.6 million a month for Facebook, and the data holds no engagement measures. The source of the Revenue column and the products per platform are unknown, so Facebook's value-per-conversion lead may not carry over to the Lebaran campaign. There's no attribution or audience-size data, so one campaign's revenue could have been helped by another, and the Retargeting pool could shrink if Brand Awareness is cut. These figures should be rechecked with data up to one month before launch.

## Trace

| Conclusion | Robustness | What would overturn it |
|---|---|---|
| Facebook's ROAS is higher than Instagram's | Robust | New data that flips the order in Conversion or Retargeting, the two types with the most revenue. So far the order is the same in 64 of 64 cleaning combinations, in the last year alone, and in Ramadan 2025 and 2026; Facebook is above Instagram in all five types |
| Facebook's lead carries over to the Lebaran campaign | Fragile | The gap comes from revenue per conversion (Rp 117,864 vs Rp 82,613 and Rp 55,937), while Facebook's cost per conversion equals TikTok's. If the cause is pricier products or a longer attribution window, the lead disappears when the campaign catalog is the same |
| Campaign type separates results more sharply than platform | Robust | Type explains 44% of the ROAS variation between campaigns, platform 17% (last year alone 45% and 18%). Across 64 cleaning combinations, the type ratio (3.67 to 4.02×) is always above the platform ratio (2.30 to 2.44×) |
| TikTok is better for Traffic | Fragile | A gap of 1.84 vs 1.66 from 67 and 42 campaigns; it could flip with a little more data |
| Shifting the budget will raise results | Not supported by the data | Monthly spend and ROAS show no significant link yet, pointing negative for TikTok and Facebook; if the campaign runs for a month, Rp 80 million for Facebook already equals its highest monthly spend (Rp 80.6 million), and the source of the value-per-conversion gap is unknown |

Available artifacts: an eight-sheet analysis workbook plus one dashboard, including a decision-test sheet (ROAS split, Ramadan and quarters, CPM, monthly spend range, monthly correlation, and budget scenarios), with all formulas open, a cleaning log that also records three checks that came back zero, a fifteen-cell cross table with the campaign count in each cell, a monthly density table, and the results of seven validation checks.
