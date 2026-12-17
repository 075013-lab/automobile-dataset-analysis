# Decision questions
| Component | P1 — No-shows by lead time | P2 — Waiting performance by department |
|---|---|---|
| Stakeholder | Scheduling manager | Clinic operations manager |
| Decision | Which booking lead band gets reminder pilot priority? | Which department warrants workflow review and measured pilot? |
| Population | All clean scheduled appointments | Attended clean appointments with numeric wait |
| Period | Oct 1–31, 2026 | Oct 1–31, 2026 |
| Numerator | Count status = No-show | Count wait_min > 15 |
| Denominator | All appointments in booking lead band | Attended appointments in department |
| Metric | No-show % | Long-wait %, plus mean wait minutes |
| Required fields | appointment_date, booking_lead_days, status | appointment_date, status, wait_min, clinic_id, clinic._id, department |
| Minimum volume | 30 attempts per lead band | 30 attended per department |
| Rank | Eligible first, then rate descending | Eligible first, then long-wait rate descending |

The thirty-observation floor is a pragmatic illustrative rule to avoid leading with unstable tiny groups, not proof of statistical significance. All groups are shown with eligibility flags. The 15-minute cutoff is an explicit simulated operational benchmark, not a clinical standard.
