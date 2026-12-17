# Data-quality checklist and cleaning trail
The seeded simulation generates 320 attempts, adds one duplicate, and injects specific defects for an auditable exercise. No real patient records. Raw JSON retained in chunks. Transformations are reproducible in prepare_data.js.
| Check | Raw issue | Treatment | Clean |
|---|---|---|---|
| Duplicate appointment_id | A001 repeated | Retain first | 0 |
| Category consistency | A003 slot ' morning ' | Normalize case/whitespace | 0 |
| Numeric field type | A005 lead stored as string | Parse integer | 0 |
| Date validity | A007 October 32 | Quarantine | 0 |
| Broken reference | A009 CL999 | Quarantine | 0 |
| Range | A011 negative lead time | Quarantine | 0 |
| Missing required slot | A013 null slot | Quarantine | 0 |
| Conditional null | No-shows lack wait duration | Retain, no imputation | 86 legitimate nulls, 230 numeric attended wait durations |
| Master keys | Four clinics | Retain unique clinic IDs | 4 |
| Final count | 321 raw rows | 1 duplicate + 4 quarantined; 2 corrected and retained | 316 |

Live Atlas validation found 0 duplicates, 0 orphan references, 0 invalid status/date/range/conditional-null rows. Attended 230 + no-show 86 = 316. All clean records lie in the analysis period. Valid long waits are retained rather than removed as outliers. See audit JSON for affected IDs and actual results for reconciliation. Fitness: all clean attempts have valid lead-day bands, outcomes and clinic IDs; all attendees have numeric waiting minutes.
