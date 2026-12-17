# Actual results and recommendations
## Problem 1 — Reduce no-shows
The first $match limits the period but retains attended and no-show attempts. $set with $switch creates lead-time bands. $group computes scheduled denominator and conditionally counts no-shows. $set calculates rates and flags groups with at least 30 attempts; $sort ranks eligible groups by descending rates, then volume and ID.

| Lead time | Scheduled | No-show | No-show rate (%) | Eligible |
|---|---:|---:|---:|---|
| 8–14 days | 154 | 61 | 39.61 | Yes |
| 3–7 days | 101 | 20 | 19.80 | Yes |
| 0–2 days | 61 | 5 | 8.20 | Yes |
| Total | 316 | 86 | 27.22 | — |

Reconciliation: 154+101+61=316; 61+20+5=86; source 86 no-shows and 230 attended. The weighted overall rate is 86/316=27.22%, not mean group percentage.
**Finding:** The long-lead band accounts for 61/86=70.93% of all simulated no-shows and is 12.39 percentage points above overall.
**Action:** pilot reminder messages/confirmation for bookings 8–14 days in advance, then measure no-show %, delivery of reminders and appointment volume against baseline. Do not infer lead time causes absence; test against a control or matched comparison in a real authorized dataset.

## Problem 2 — Improve waiting experience
$match selects attended records in period with numeric duration. $lookup and $unwind retrieve department, then $group calculates attended denominator, long waits and average minutes. $set derives rates, mean and minimum-volume flag; $sort ranks. No-show nulls excluded by explicit filter, rather than silently let $avg skip them.
| Department | Attended | Wait >15 min | Long wait (%) | Avg wait min | Eligible |
|---|---:|---:|---:|---:|---|
| General Medicine | 60 | 39 | 65.00 | 22.65 | Yes |
| Eye Care | 54 | 21 | 38.89 | 16.57 | Yes |
| Dental | 58 | 18 | 31.03 | 13.74 | Yes |
| Physiotherapy | 58 | 14 | 24.14 | 13.66 | Yes |
| Total | 230 | 92 | 40.00 | — | — |

Reconciliation: 60+54+58+58=230; 39+21+18+14=92, matching an independent direct filter result. Overall rate 92/230=40%; General Medicine contributes 42.39% of those waits and is 25 percentage points above overall.
**Action:** prioritize observation of check-in, queue and appointment spacing in General Medicine; investigate demand and capacity with operational timestamps before a small scheduling pilot. Monitor wait share and mean, not simply patient count.

## Limits
Fully synthetic simulation, one month, four departments, no clinical facts or patient identities. Rates are controlled by generation assumptions rather than observed practice. No staff capacity, actual arrival timestamps or cancellation reasons. No causal claims, clinical standard or statistical significance implied. Both results are reproducible from provided pipelines and exact data. See results/atlas_outputs.json for actual Atlas outputs.
